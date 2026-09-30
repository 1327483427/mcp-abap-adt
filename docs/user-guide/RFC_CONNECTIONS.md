# RFC Connections (saprouter & load balancing)

The server can talk to SAP ADT over **RFC** (via the standard function module
`SADT_REST_RFC_ENDPOINT`, the same one Eclipse ADT uses through JCo) instead
of HTTP. RFC connections are inherently stateful — one ABAP session persists
for the connection lifetime — which solves the HTTP 423 "invalid lock handle"
problem on legacy systems (BASIS < 7.50) and reaches systems that are only
exposed through a **saprouter** or a **message server** (load balancing).

## Prerequisites

1. **SAP NW RFC SDK** installed on the machine running the MCP server
   (`SAPNWRFC_HOME` set, native libs on `PATH`).
2. An RFC driver package (tried in this order):
   ```bash
   npm install @mcp-abap-adt/sap-rfc-lite   # preferred
   # or
   npm install node-rfc
   ```
   Without a driver the server still starts; RFC requests fail with an
   actionable per-tool error.
3. The ADT user needs `S_RFC` authorization for `SADT_REST_RFC_ENDPOINT`
   (SAP Note 3569684). RFC supports **basic authentication only**.

## Connection modes

### Direct (default)

`ashost` comes from the `SAP_URL` hostname and `sysnr` is derived from the
URL port using the SAP convention `80XX → XX` (`http://host:8042` → sysnr
`42`, port 8000 → sysnr `00`). Override the system number explicitly when
the port does not follow the convention.

Router string format: `/H/<router-host>/S/<router-port>/H/<target-host>/S/<target-port>`
(e.g. `/H/router.corp/S/3299/H/sap-host.example.com/S/3200`).

### Load balancing (message server)

Set `mshost` + `r3name` (+ optional `group`, default `PUBLIC`); `ashost` and
`sysnr` are then omitted. `SAP_URL` is still required as the **logical** ADT
base URL (used for URI building), its host/port are not used for dialing.
A router string may be combined with load balancing.

## Configuration

Header values always win over environment variables; environment variables
serve as fallback (or as the only source in `.env`/stdio mode).

| Purpose | Request header | Environment (.env) |
| --- | --- | --- |
| Enable RFC transport | `x-sap-connection-type: rfc` | `SAP_CONNECTION_TYPE=rfc` |
| Saprouter string | `x-sap-saprouter` | `SAP_SAPROUTER` |
| System number override | `x-sap-sysnr` | `SAP_SYSNR` |
| Message server host | `x-sap-mshost` | `SAP_MSHOST` |
| System ID (SID) | `x-sap-r3name` | `SAP_R3NAME` |
| Logon group | `x-sap-group` | `SAP_GROUP` |

Validation: `mshost`/`r3name` must be provided together; `group` requires
them; RFC routing headers without `x-sap-connection-type: rfc` are rejected
with a hint; RFC + `x-sap-jwt-token` is rejected (basic auth only).

### Per-project MCP client configuration (HTTP transport)

Each project points at the same server URL and carries its own headers:

```json
{
  "type": "http",
  "url": "http://127.0.0.1:3090/mcp/stream/http",
  "headers": {
    "Content-Type": "application/json",
    "x-sap-url": "http://sap-host.example.com:8000",
    "x-sap-connection-type": "rfc",
    "x-sap-saprouter": "/H/router.corp/S/3299/H/sap-host.example.com/S/3200",
    "x-sap-auth-type": "basic",
    "x-sap-login": "your-username",
    "x-sap-password": "********",
    "x-sap-client": "300"
  }
}
```

### .env example (direct via router)

```dotenv
SAP_URL=http://sap-host.example.com:8000
SAP_AUTH_TYPE=basic
SAP_CONNECTION_TYPE=rfc
SAP_SAPROUTER=/H/router.corp/S/3299/H/sap-host.example.com/S/3200
SAP_USERNAME=your-username
SAP_PASSWORD=********
SAP_CLIENT=300
```

### .env example (load balancing)

```dotenv
SAP_URL=http://logical-adt-url:8000
SAP_CONNECTION_TYPE=rfc
SAP_MSHOST=ms-host.corp
SAP_R3NAME=PRD
SAP_GROUP=PUBLIC
SAP_USERNAME=your-username
SAP_PASSWORD=********
SAP_CLIENT=300
```

## Connection pool

All non-stdio connections (including every header-routed request) are
pooled: the key covers URL, client, credentials, connection type and all
RFC routing fields, so each project/system keeps its own live connection and
tool calls skip the repeated login/CSRF round trip.

- Idle entries are closed after **30 minutes** (`MCP_CONNECTION_POOL_TTL_MS`
  overrides, `0` disables).
- At most **32 entries** are kept (`MCP_CONNECTION_POOL_MAX` overrides);
  least-recently-used entries are evicted.
- Dead RFC entries (failed `alive` check) are transparently recreated on the
  next request; failed logins are evicted immediately.

## Related docs

- [Authentication & Destinations](AUTHENTICATION.md)
- [RFC setup (SDK install)](../installation/RFC_SETUP.md)
