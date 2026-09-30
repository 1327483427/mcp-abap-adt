# Authentication & Destinations

The server supports multiple auth flows. The primary (and recommended) model is **destination-based authentication** using service keys.

## Destinations

A **destination** is simply the **filename** of a service key stored in the service-keys directory.

- Put service keys here:
  - Linux/macOS: `~/.config/mcp-abap-adt/service-keys`
  - Windows: `%USERPROFILE%\Documents\mcp-abap-adt\service-keys`
- The filename (without extension) becomes the destination name.

Example:

```
~/.config/mcp-abap-adt/service-keys/TRIAL.json
```

Use it like this:

```bash
mcp-abap-adt --transport=stdio --mcp=TRIAL
```

The server will load the matching service key and manage tokens automatically.
When `--mcp=<destination>` is specified, automatic fallback loading of local `./.env` is skipped.

## .env Authentication

You can also provide credentials via `.env`:

- In the current directory: `.env`
- By destination: `--env <destination>` (resolved to sessions `<destination>.env`)
- Or explicitly: `--env-path /path/to/.env`

This is useful for quick local testing or when you do not want to store service keys.

**Important:** The default system type is **onprem** (set `SAP_SYSTEM_TYPE=cloud` for ABAP Cloud/BTP systems). On-premise-only tools such as Programs are enabled by default.

**.env comments rule:** only full-line comments are supported (lines that start with `#`).  
Inline comments are not parsed, so keep comments on separate lines.

### Generate .env from Service Key

```bash
npm install -g @mcp-abap-adt/connection
mcp-auth auth -k path/to/service-key.json
```

This writes JWT details to `.env`.

**Claude recommendation:** for Claude, prefer service keys in `service-keys` and use `--mcp=<destination>` instead of manual tokens.

If browser-based OAuth callback port is occupied, override it:

```bash
mcp-abap-adt --transport=http --mcp=TRIAL --browser-auth-port=5100
```

## HTTP/SSE Headers

For HTTP/SSE transports, you can supply auth per request using headers:

- JWT: `x-sap-url`, `x-sap-client`, `x-sap-auth-type=jwt`, `x-sap-jwt-token`
- Basic: `x-sap-url`, `x-sap-client`, `x-sap-auth-type=basic`, `x-sap-login`, `x-sap-password`
- System context (optional): `x-sap-master-system`, `x-sap-responsible`
- RFC transport (basic auth only, see [RFC Connections](RFC_CONNECTIONS.md)):
  `x-sap-connection-type=rfc`, `x-sap-saprouter`, `x-sap-sysnr`, `x-sap-mshost`,
  `x-sap-r3name`, `x-sap-group` (headers override the matching `SAP_*` env vars)

Header-based auth is useful for proxy setups or dynamic routing — one server
instance at `http://127.0.0.1:3090/mcp/stream/http` can serve multiple
projects, each targeting its own SAP system. Connections are pooled per
system+credentials, and per-system caches are isolated, so concurrent
multi-system use is safe.

## Related Docs

- Client setup: `docs/user-guide/CLIENT_CONFIGURATION.md`
- Service key example: `docs/installation/examples/SERVICE_KEY_SETUP.md`
- Server CLI options: `docs/user-guide/CLI_OPTIONS.md`
