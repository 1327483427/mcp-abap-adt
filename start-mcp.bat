@echo off
setlocal
rem MCP outbound connections must bypass local/environment proxies.
set "HTTP_PROXY="
set "HTTPS_PROXY="
set "ALL_PROXY="
set "NO_PROXY=*"

if exist "D:\Program Files\nodejs\node.exe" set "PATH=D:\Program Files\nodejs;%PATH%"
if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%PATH%"
set "SAPNWRFC_HOME=C:\nwsdk\nwrfcsdk"
set "PATH=%SAPNWRFC_HOME%\lib;%SAPNWRFC_HOME%\bin;%PATH%"
cd /d "%~dp0"
title MCP ABAP ADT 2 [HTTP:3090]
if not exist "%SAPNWRFC_HOME%\lib\sapnwrfc.dll" (
  echo SAP NW RFC SDK not found at %SAPNWRFC_HOME%.
  exit /b 1
)
if not exist "dist\server\launcher.js" (
  echo Build missing. Run npm ci and npm run build:fast first.
  exit /b 1
)
node -e "require('@mcp-abap-adt/sap-rfc-lite'); console.log('RFC driver: OK')"
if errorlevel 1 exit /b 1
if /i "%~1"=="--inspector" (
  call node_modules\.bin\mcp-inspector.cmd node bin\mcp-abap-adt.js --transport=stdio
  exit /b
)
for /f "delims=" %%V in ('node -p "require('./package.json').version"') do set "npm_package_version=%%V"
echo Endpoint: http://127.0.0.1:3090/mcp/stream/http
echo Health:   http://127.0.0.1:3090/mcp/health
set "MCP_DESTINATION_ARGS="
if exist "destinations\*.env" set "MCP_DESTINATION_ARGS=--destinations-dir=./destinations"
node bin\mcp-abap-adt.js --transport=http --http-host=127.0.0.1 --http-port=3090 --http-json-response --exposition=readonly,high,compact %MCP_DESTINATION_ARGS%
exit /b %ERRORLEVEL%
