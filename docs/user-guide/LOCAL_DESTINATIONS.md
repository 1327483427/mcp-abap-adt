# RFC 多系统连接

在项目根目录创建 `destinations/`，为每个系统创建 `<别名>.env`，填写连接参数和 `SAP_DESCRIPTION`。例如 `DEV.env`、`QAS.env`。整个 `destinations/` 目录由 Git 忽略，不随代码提交。仅开发系统设置 `SAP_ACCESS=readwrite`，正式系统设置 `SAP_ACCESS=readonly`。默认只读，并在调用前拦截修改、程序执行和单元测试启动等操作。

使用以下通用模板填写本地配置：

```dotenv
SAP_DESCRIPTION="SAP RFC system"
SAP_ACCESS=readonly
SAP_CONNECTION_TYPE=rfc
SAP_SYSTEM_TYPE=onprem
SAP_URL=http://<sap-host>:8000
SAP_CLIENT=<client>
SAP_USERNAME=<username>
SAP_PASSWORD="<password>"
SAP_LANGUAGE=ZH
SAP_SYSNR=00
# SAP_SAPROUTER=/H/<router-host>/S/3299/H/<sap-host>
```

通过 `start-mcp.bat` 启动时，只要目录存在 `.env` 文件就自动启用多系统模式。配置在启动时读取，更新后重启服务。命令行也可显式使用 `--destinations-dir=./destinations` 或环境变量 `MCP_DESTINATIONS_DIR`。该模式支持 Streamable HTTP。

客户端示例，别名需要对应已经填写的文件。

```json
{
  "type": "http",
  "url": "http://127.0.0.1:3090/mcp/stream/http",
  "headers": {
    "Content-Type": "application/json",
    "x-mcp-allowed-destinations": "DEV | QAS"
  }
}
```

每次工具调用通过 `x-mcp-destination` 参数选择一个系统。系统说明在 MCP 初始化时发送，工具目录的枚举按请求头过滤。HTTP 请求头也可使用 `x-mcp-destination` 固定目标，若同时传工具参数，两处必须一致。列表外的系统在创建 RFC 连接前被拒绝。该允许列表由客户端声明，客户端配置的访问控制由运行环境负责。

```json
{
  "name": "ReadProgram",
  "arguments": {
    "x-mcp-destination": "QAS",
    "program_name": "ZREPORT"
  }
}
```

RFC 模式复用项目现有 SAP NW RFC SDK 和连接池，支持 `SAP_SAPROUTER`、`SAP_SYSNR`、`SAP_MSHOST`、`SAP_R3NAME`、`SAP_GROUP`。这些参数按文件独立读取。RFC 认证使用 SAP 用户名和密码。
