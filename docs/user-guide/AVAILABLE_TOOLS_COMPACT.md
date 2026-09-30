# 紧凑工具 - MCP ABAP ADT 服务器

从 `src/handlers/compact/high` 代码生成（非文档）。

- 组：紧凑
- 工具总数：22

### 工作原理

Compact 是一个外观层，基于现有的高级/运行时处理器。
通过意图调用一个紧凑工具，并通过类型化 payload 字段进行路由。

## 开始使用

按意图选择工具：

- 创建对象 -> `创建处理器`
- 读取对象 -> `获取处理器`
- 更新对象 -> `更新处理器`
- 删除对象 -> `删除处理器`
- 验证对象/绑定 -> `验证处理器`
- 激活对象 -> `激活处理器`
- 锁定对象 -> `锁定处理器`
- 解锁对象 -> `解锁处理器`
- 检查运行（语法） -> `检查处理器`
- ABAP Unit 运行/状态/结果 -> `单元测试运行处理器|单元测试状态处理器|单元测试结果处理器`
- CDS Unit 状态/结果 -> `CDS单元测试状态处理器|CDS单元测试结果处理器`
- 运行时性能分析 运行/列表/查看 -> `性能跟踪运行处理器|性能跟踪列表处理器|性能跟踪查看处理器`
- 运行时转储 列表/查看 -> `转储列表处理器|转储查看处理器`
- 服务绑定 列表/验证 -> `服务绑定类型列表处理器|服务绑定验证处理器`
- 创建传输请求 -> `创建传输处理器`

请求契约：

- CRUD: `创建处理器|获取处理器|更新处理器|删除处理器` with required `object_type（对象类型）`.
- 生命周期：`验证处理器|激活处理器|锁定处理器|解锁处理器|检查处理器`，使用紧凑生命周期参数。
- 上述专用操作工具使用窄类型 payload。

### 路由矩阵

数据源：`src/handlers/compact/high/compactMatrix.ts`.
外观层分发 is 由 `object_type（对象类型）` 决定 CRUD 操作。

| object_type（对象类型） | CRUD |
| --- | --- |
| `BEHAVIOR_DEFINITION`（行为定义）| `create`、`get`、`update`、`delete` |
| `BEHAVIOR_IMPLEMENTATION`（行为实现）| `create`、`get`、`update`、`delete` |
| `CDS_UNIT_TEST`（CDS 单元测试）| `create`、`get`、`update`、`delete` |
| `CLASS`（类）| `create`、`get`、`update`、`delete` |
| `DATA_ELEMENT`（数据元素）| `create`、`get`、`update`、`delete` |
| `DOMAIN`（域）| `create`、`get`、`update`、`delete` |
| `FUNCTION_GROUP`（函数组）| `create`、`get`、`update`、`delete` |
| `FUNCTION_MODULE`（函数模块）| `create`、`get`、`update`、`delete` |
| `INTERFACE`（接口）| `create`、`get`、`update`、`delete` |
| `LOCAL_DEFINITIONS`（本地定义）| `get`、`update`、`delete` |
| `LOCAL_MACROS`（本地宏）| `get`、`update`、`delete` |
| `LOCAL_TEST_CLASS`（本地测试类）| `get`、`update`、`delete` |
| `LOCAL_TYPES`（本地类型）| `get`、`update`、`delete` |
| `METADATA_EXTENSION`（元数据扩展）| `create`、`get`、`update`、`delete` |
| `PACKAGE`（包）| `create`、`get` |
| `PROGRAM`（程序）| `create`、`get`、`update`、`delete` |
| `RUNTIME_DUMP`（运行时转储）| - |
| `RUNTIME_PROFILE`（运行时性能分析）| - |
| `SERVICE_BINDING`（服务绑定）| `create`、`get`、`update`、`delete` |
| `SERVICE_DEFINITION`（服务定义）| `create`、`get`、`update`、`delete` |
| `STRUCTURE`（结构体）| `create`、`get`、`update`、`delete` |
| `TABLE`（表）| `create`、`get`、`update`、`delete` |
| `TRANSPORT`（传输请求）| `create` |
| `UNIT_TEST`（单元测试）| `create`、`get`、`update`、`delete` |
| `VIEW`（视图）| `create`、`get`、`update`、`delete` |

不支持的组合返回确定性错误：
- `Unsupported <operation> for object_type（对象类型）: <TYPE>`

### 操作指南

推荐使用专用紧凑工具和最小 payload：

| Goal | Tool | 必填字段 |
| --- | --- | --- |
| Run ABAP Unit | `单元测试运行处理器` | `tests[]` |
| Unit status | `单元测试状态处理器` | `run_id` |
| Unit result | `单元测试结果处理器` | `run_id` |
| CDS unit status | `CDS单元测试状态处理器` | `run_id` |
| CDS unit result | `CDS单元测试结果处理器` | `run_id` |
| List binding types | `服务绑定类型列表处理器` | none |
| Validate binding | `服务绑定验证处理器` | `service_binding_name`, `service_definition_name` |
| Create transport | `创建传输处理器` | `描述` |
| Run profiling (class/program) | `性能跟踪运行处理器` | `target_type` + target name |
| List profiler traces | `性能跟踪列表处理器` | none |
| Read profiler trace | `性能跟踪查看处理器` | `trace_id_or_uri`, `view` |
| List dumps | `转储列表处理器` | none |
| Read dump | `转储查看处理器` | `dump_id` |

## Minimal Payload Contracts

- `创建处理器|Get|Update|Delete`: always require `object_type（对象类型）`, plus object-specific fields.
- Dedicated action tools above expose narrow payloads.
- Common required pairs:
  - unit tests status/result: `run_id`
  - dump details: `dump_id`
  - profiler details: `trace_id_or_uri` + `view` (`hitlist|statements|db_accesses`)
  - service binding validate: `service_binding_name` + `service_definition_name`
  - class profiling: `class_name`
  - program profiling: `program_name`

### Quick Examples

- Run profiling for class:
  - `性能跟踪运行处理器` + `{ "target_type":"CLASS", "class_name":"ZCL_FOO" }`
- Read one profiler trace:
  - `性能跟踪查看处理器` + `{ "trace_id_or_uri":"...", "view":"hitlist" }`
- Read one dump:
  - `转储查看处理器` + `{ "dump_id":"...", "view":"summary" }`

- List dumps:
  - `转储列表处理器` + `{ "top":20, "orderby":"CREATED_AT desc" }`
- List profiler traces:
  - `性能跟踪列表处理器` + `{}`
- Validate service binding:
  - `服务绑定验证处理器` + `{ "service_binding_name":"ZSB_FOO", "service_definition_name":"ZSD_FOO" }`

## 导航

- [Compact Group](#compact-group)
  - [激活处理器](#handleractivate-compact)
  - [CDS单元测试结果处理器](#handlercdsunittestresult-compact)
  - [CDS单元测试状态处理器](#handlercdsunitteststatus-compact)
  - [检查处理器](#handlercheckrun-compact)
  - [创建处理器](#handlercreate-compact)
  - [删除处理器](#handlerdelete-compact)
  - [转储列表处理器](#handlerdumplist-compact)
  - [转储查看处理器](#handlerdumpview-compact)
  - [获取处理器](#handlerget-compact)
  - [锁定处理器](#handlerlock-compact)
  - [性能跟踪列表处理器](#handlerprofilelist-compact)
  - [性能跟踪运行处理器](#handlerprofilerun-compact)
  - [性能跟踪查看处理器](#handlerprofileview-compact)
  - [服务绑定类型列表处理器](#handlerservicebindinglisttypes-compact)
  - [服务绑定验证处理器](#handlerservicebindingvalidate-compact)
  - [创建传输处理器](#handlertransportcreate-compact)
  - [单元测试结果处理器](#handlerunittestresult-compact)
  - [单元测试运行处理器](#handlerunittestrun-compact)
  - [单元测试状态处理器](#handlerunitteststatus-compact)
  - [解锁处理器](#handlerunlock-compact)
  - [更新处理器](#handlerupdate-compact)
  - [验证处理器](#handlervalidate-compact)

---

<a id="compact-group"></a>
## Compact Group

<a id="compact"></a>
### Compact

<a id="handleractivate-compact"></a>
#### 激活处理器 (Compact)
**描述：** Activate operation. Single mode(object_name*, object_adt_type*). Batch mode(objects[].name*, objects[].type*).

**来源：** `src/handlers/compact/high/handle激活处理器.ts`

**参数：**
- `object_adt_type` （字符串，可选） - ADT 对象类型 code (例如 CLAS/OC, PROG/P). Required for single-object activation form.
- `object_name` （字符串，可选） - 对象名称 for single-object activation form.
- `object_type（对象类型）` (any, optional) - 
- `objects` （数组，可选） - Explicit objects list for batch activation.
- `preaudit` （布尔值，可选） - Run pre-audit checks before activation.

---

<a id="handlercdsunittestresult-compact"></a>
#### CDS单元测试结果处理器 (Compact)
**描述：** CDS unit test result. object_type（对象类型）: not used. Required: run_id*. Optional: with_navigation_uris, format(abapunit|junit). Response: JSON.

**来源：** `src/handlers/compact/high/handleCDS单元测试结果处理器.ts`

**参数：**
- `aggregate` （布尔值，可选） - Aggregate profiling data.
- `all_db_events` （布尔值，可选） - Trace all DB events.
- `all_dynpro_events` （布尔值，可选） - Trace dynpro events.
- `all_internal_table_events` （布尔值，可选） - Trace internal table events.
- `all_misc_abap_statements` （布尔值，可选） - Trace miscellaneous ABAP statements.
- `all_procedural_units` （布尔值，可选） - Trace all procedural units.
- `all_system_kernel_events` （布尔值，可选） - Trace system kernel events.
- `amdp_trace` （布尔值，可选） - Enable AMDP tracing.
- `class_name` （字符串，可选） - 类名称 for profiling.
- `描述` （字符串，可选） - Profiler run 描述.
- `explicit_on_off` （布尔值，可选） - Use explicit on/off trace sections.
- `max_size_for_trace_file` （数字，可选） - Maximum trace file size.
- `max_time_for_tracing` （数字，可选） - Maximum tracing time.
- `program_name` （字符串，可选） - 程序名称 for profiling.
- `sql_trace` （布尔值，可选） - Enable SQL trace.
- `target_type` （字符串，必填） - Profile execution target kind.
- `with_rfc_tracing` （布尔值，可选） - Enable RFC tracing.

---

<a id="handlercdsunitteststatus-compact"></a>
#### CDS单元测试状态处理器 (Compact)
**描述：** CDS unit test status. object_type（对象类型）: not used. Required: run_id*. Optional: with_long_polling. Response: JSON.

**来源：** `src/handlers/compact/high/handleCDS单元测试状态处理器.ts`

**参数：**
- `aggregate` （布尔值，可选） - Aggregate profiling data.
- `all_db_events` （布尔值，可选） - Trace all DB events.
- `all_dynpro_events` （布尔值，可选） - Trace dynpro events.
- `all_internal_table_events` （布尔值，可选） - Trace internal table events.
- `all_misc_abap_statements` （布尔值，可选） - Trace miscellaneous ABAP statements.
- `all_procedural_units` （布尔值，可选） - Trace all procedural units.
- `all_system_kernel_events` （布尔值，可选） - Trace system kernel events.
- `amdp_trace` （布尔值，可选） - Enable AMDP tracing.
- `class_name` （字符串，可选） - 类名称 for profiling.
- `描述` （字符串，可选） - Profiler run 描述.
- `explicit_on_off` （布尔值，可选） - Use explicit on/off trace sections.
- `max_size_for_trace_file` （数字，可选） - Maximum trace file size.
- `max_time_for_tracing` （数字，可选） - Maximum tracing time.
- `program_name` （字符串，可选） - 程序名称 for profiling.
- `sql_trace` （布尔值，可选） - Enable SQL trace.
- `target_type` （字符串，必填） - Profile execution target kind.
- `with_rfc_tracing` （布尔值，可选） - Enable RFC tracing.

---

<a id="handlercheckrun-compact"></a>
#### 检查处理器 (Compact)
**描述：** CheckRun operation (syntax, no activation). object_type（对象类型） required: CLASS(object_name*), PROGRAM(object_name*), INTERFACE(object_name*), FUNCTION_GROUP(object_name*), FUNCTION_MODULE(object_name*), TABLE(object_name*), STRUCTURE(object_name*), VIEW(object_name*), DOMAIN(object_name*), DATA_ELEMENT(object_name*), PACKAGE(object_name*), BEHAVIOR_DEFINITION(object_name*), BEHAVIOR_IMPLEMENTATION(object_name*), METADATA_EXTENSION(object_name*).

**来源：** `src/handlers/compact/high/handle检查处理器.ts`

**参数：**
- `session_id` （字符串，可选） - Optional ADT session id for stateful check flow.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful check flow.
- `version` （字符串，可选，默认值：） - Version to syntax-check.

---

<a id="handlercreate-compact"></a>
#### 创建处理器 (Compact)
**描述：** Create operation. object_type（对象类型） required: PACKAGE(package_name*), DOMAIN(domain_name*), DATA_ELEMENT(data_element_name*), TABLE(table_name*), STRUCTURE(structure_name*), VIEW(view_name*), SERVICE_DEFINITION(service_definition_name*), SERVICE_BINDING(service_binding_name*), CLASS(class_name*), PROGRAM(program_name*), INTERFACE(interface_name*), FUNCTION_GROUP(function_group_name*), FUNCTION_MODULE(function_module_name*, function_group_name*), BEHAVIOR_DEFINITION(behavior_definition_name*), BEHAVIOR_IMPLEMENTATION(behavior_implementation_name*), METADATA_EXTENSION(元数据_extension_name*), UNIT_TEST(run_id*), CDS_UNIT_TEST(run_id*).

**来源：** `src/handlers/compact/high/handle创建处理器.ts`

**参数：**
- `activate` （布尔值，可选） - Activate object after create.
- `application` （字符串，可选） - Domain application area.
- `class_name` （字符串，可选） - ABAP 类 name.
- `conversion_exit` （字符串，可选） - Conversion exit name.
- `datatype` （字符串，可选） - ABAP data type.
- `decimals` （数字，可选） - Decimal places.
- `描述` （字符串，可选） - Human-readable object 描述.
- `domain_name` （字符串，可选） - ABAP 域 name.
- `fixed_values` （数组，可选） - Domain fixed values list.
- `function_group_name` （字符串，可选） - ABAP 函数组 name.
- `function_module_name` （字符串，可选） - ABAP 函数模块 name.
- `length` （数字，可选） - Length for typed artifacts.
- `lowercase` （布尔值，可选） - Allow lowercase values (domain setting).
- `object_type（对象类型）` (any, required) - 
- `package_name` （字符串，可选） - ABAP 包 name.
- `program_name` （字符串，可选） - ABAP 程序 name.
- `program_type` （字符串，可选） - ABAP 程序 type.
- `sign_exists` （布尔值，可选） - Allow signed values (domain setting).
- `transport_request` （字符串，可选） - 传输请求 id (if required by system).
- `value_table` （字符串，可选） - Foreign key value table.

---

<a id="handlerdelete-compact"></a>
#### 删除处理器 (Compact)
**描述：** Delete operation. object_type（对象类型） required: PACKAGE(package_name*), DOMAIN(domain_name*), DATA_ELEMENT(data_element_name*), TABLE(table_name*), STRUCTURE(structure_name*), VIEW(view_name*), SERVICE_DEFINITION(service_definition_name*), SERVICE_BINDING(service_binding_name*), CLASS(class_name*), LOCAL_TEST_CLASS(class_name*), LOCAL_TYPES(class_name*), LOCAL_DEFINITIONS(class_name*), LOCAL_MACROS(class_name*), PROGRAM(program_name*), INTERFACE(interface_name*), FUNCTION_GROUP(function_group_name*), FUNCTION_MODULE(function_module_name*, function_group_name*), BEHAVIOR_DEFINITION(behavior_definition_name*), BEHAVIOR_IMPLEMENTATION(behavior_implementation_name*), METADATA_EXTENSION(元数据_extension_name*), UNIT_TEST(run_id*), CDS_UNIT_TEST(run_id*).

**来源：** `src/handlers/compact/high/handle删除处理器.ts`

**参数：**
- `class_name` （字符串，可选） - ABAP 类 name.
- `domain_name` （字符串，可选） - ABAP 域 name.
- `function_group_name` （字符串，可选） - ABAP 函数组 name.
- `function_module_name` （字符串，可选） - ABAP 函数模块 name.
- `object_type（对象类型）` (any, required) - 
- `program_name` （字符串，可选） - ABAP 程序 name.
- `transport_request` （字符串，可选） - 传输请求 id (if required by system).

---

<a id="handlerdumplist-compact"></a>
#### 转储列表处理器 (Compact)
**描述：** Runtime dump list. object_type（对象类型）: not used. Required: none. Optional: user, inlinecount, top, skip, orderby. Response: JSON.

**来源：** `src/handlers/compact/high/handle转储列表处理器.ts`

**参数：**
- `inlinecount` （字符串，可选） - Include total count in response.
- `orderby` （字符串，可选） - Sort expression.
- `skip` （数字，可选） - Offset for pagination.
- `top` （数字，可选） - Limit number of returned dumps.
- `user` （字符串，可选） - Filter dumps by user.

---

<a id="handlerdumpview-compact"></a>
#### 转储查看处理器 (Compact)
**描述：** Runtime dump view. object_type（对象类型）: not used. Required: dump_id*. Optional: view(default|summary|formatted). Response: JSON.

**来源：** `src/handlers/compact/high/handle转储查看处理器.ts`

**参数：**
- `dump_id` （字符串，必填） - Runtime dump id.
- `view` （字符串，可选，默认值：） - Dump rendering mode.

---

<a id="handlerget-compact"></a>
#### 获取处理器 (Compact)
**描述：** Read operation. object_type（对象类型） required: PACKAGE(package_name*), DOMAIN(domain_name*), DATA_ELEMENT(data_element_name*), TABLE(table_name*), STRUCTURE(structure_name*), VIEW(view_name*), SERVICE_DEFINITION(service_definition_name*), SERVICE_BINDING(service_binding_name*), CLASS(class_name*), LOCAL_TEST_CLASS(class_name*), LOCAL_TYPES(class_name*), LOCAL_DEFINITIONS(class_name*), LOCAL_MACROS(class_name*), PROGRAM(program_name*), INTERFACE(interface_name*), FUNCTION_GROUP(function_group_name*), FUNCTION_MODULE(function_module_name*, function_group_name*), BEHAVIOR_DEFINITION(behavior_definition_name*), BEHAVIOR_IMPLEMENTATION(behavior_implementation_name*), METADATA_EXTENSION(元数据_extension_name*), UNIT_TEST(run_id*), CDS_UNIT_TEST(run_id*).

**来源：** `src/handlers/compact/high/handle获取处理器.ts`

**参数：**
- `behavior_definition_name` （字符串，可选） - 行为定义名称.
- `behavior_implementation_name` （字符串，可选） - 行为实现名称.
- `class_name` （字符串，可选） - 类名称.
- `data_element_name` （字符串，可选） - 数据元素名称.
- `domain_name` （字符串，可选） - 域名称.
- `function_group_name` （字符串，可选） - 函数组名称.
- `function_module_name` （字符串，可选） - 函数模块名称.
- `interface_name` （字符串，可选） - 接口名称.
- `元数据_extension_name` （字符串，可选） - 元数据扩展名称.
- `object_type（对象类型）` (any, required) - 
- `package_name` （字符串，可选） - 包名称.
- `program_name` （字符串，可选） - 程序名称.
- `response_format` （字符串，可选） - Response format for SERVICE_BINDING reads.
- `run_id` （字符串，可选） - Unit test run id.
- `service_binding_name` （字符串，可选） - 服务绑定名称.
- `service_definition_name` （字符串，可选） - 服务定义名称.
- `structure_name` （字符串，可选） - 结构体名称.
- `table_name` （字符串，可选） - 表名称.
- `version` (any, optional) - 
- `view_name` （字符串，可选） - 视图名称.

---

<a id="handlerlock-compact"></a>
#### 锁定处理器 (Compact)
**描述：** Lock operation. object_type（对象类型） required: CLASS(object_name*), PROGRAM(object_name*), INTERFACE(object_name*), FUNCTION_GROUP(object_name*), FUNCTION_MODULE(object_name*), TABLE(object_name*), STRUCTURE(object_name*), VIEW(object_name*), DOMAIN(object_name*), DATA_ELEMENT(object_name*), PACKAGE(object_name*), BEHAVIOR_DEFINITION(object_name*), BEHAVIOR_IMPLEMENTATION(object_name*), METADATA_EXTENSION(object_name*).

**来源：** `src/handlers/compact/high/handle锁定处理器.ts`

**参数：**
- `session_id` （字符串，可选） - Optional ADT session id for stateful lock flow.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful lock flow.
- `super_package` （字符串，可选） - Super package context when relevant.

---

<a id="handlerprofilelist-compact"></a>
#### 性能跟踪列表处理器 (Compact)
**描述：** Runtime profiling list. object_type（对象类型）: not used. Required: none. Response: JSON.

**来源：** `src/handlers/compact/high/handle性能跟踪列表处理器.ts`

**参数：**
- See schema reference `compactProfileListSchema` in source file

---

<a id="handlerprofilerun-compact"></a>
#### 性能跟踪运行处理器 (Compact)
**描述：** Runtime profiling run. object_type（对象类型）: not used. Required: target_type*(CLASS|PROGRAM) + class_name* for CLASS or program_name* for PROGRAM. Optional profiling flags and 描述. Response: JSON.

**来源：** `src/handlers/compact/high/handle性能跟踪运行处理器.ts`

**参数：**
- `aggregate` （布尔值，可选） - Aggregate profiling data.
- `all_db_events` （布尔值，可选） - Trace all DB events.
- `all_dynpro_events` （布尔值，可选） - Trace dynpro events.
- `all_internal_table_events` （布尔值，可选） - Trace internal table events.
- `all_misc_abap_statements` （布尔值，可选） - Trace miscellaneous ABAP statements.
- `all_procedural_units` （布尔值，可选） - Trace all procedural units.
- `all_system_kernel_events` （布尔值，可选） - Trace system kernel events.
- `amdp_trace` （布尔值，可选） - Enable AMDP tracing.
- `class_name` （字符串，可选） - 类名称 for profiling.
- `描述` （字符串，可选） - Profiler run 描述.
- `explicit_on_off` （布尔值，可选） - Use explicit on/off trace sections.
- `max_size_for_trace_file` （数字，可选） - Maximum trace file size.
- `max_time_for_tracing` （数字，可选） - Maximum tracing time.
- `program_name` （字符串，可选） - 程序名称 for profiling.
- `sql_trace` （布尔值，可选） - Enable SQL trace.
- `target_type` （字符串，必填） - Profile execution target kind.
- `with_rfc_tracing` （布尔值，可选） - Enable RFC tracing.

---

<a id="handlerprofileview-compact"></a>
#### 性能跟踪查看处理器 (Compact)
**描述：** Runtime profiling view. object_type（对象类型）: not used. Required: trace_id_or_uri*, view*(hitlist|statements|db_accesses). Optional: with_system_events, id, with_details, auto_drill_down_threshold. Response: JSON.

**来源：** `src/handlers/compact/high/handle性能跟踪查看处理器.ts`

**参数：**
- `auto_drill_down_threshold` （数字，可选） - Auto drill-down threshold.
- `id` （数字，可选） - Optional statement/access id.
- `trace_id_or_uri` （字符串，必填） - Profiler trace id or URI.
- `view` （字符串，必填） - Profiler trace view kind.
- `with_details` （布尔值，可选） - Include detailed payload.
- `with_system_events` （布尔值，可选） - Include system events in analysis.

---

<a id="handlerservicebindinglisttypes-compact"></a>
#### 服务绑定类型列表处理器 (Compact)
**描述：** Service binding types list. object_type（对象类型）: not used. Required: none. Optional: response_format(xml|json|plain). Response: XML/JSON/plain by response_format.

**来源：** `src/handlers/compact/high/handle服务绑定类型列表处理器.ts`

**参数：**
- `response_format` （字符串，可选，默认值：） - Response format for protocol types list.

---

<a id="handlerservicebindingvalidate-compact"></a>
#### 服务绑定验证处理器 (Compact)
**描述：** Service binding validate before create. object_type（对象类型）: not used. Required: service_binding_name*, service_definition_name*. Optional: service_binding_version, package_name, 描述. Response: JSON.

**来源：** `src/handlers/compact/high/handle服务绑定验证处理器.ts`

**参数：**
- `描述` （字符串，可选） - Binding 描述.
- `package_name` （字符串，可选） - Target 包名称.
- `service_binding_name` （字符串，必填） - 服务绑定名称 to validate.
- `service_binding_version` （字符串，可选） - Service binding version.
- `service_definition_name` （字符串，必填） - 服务定义名称 to pair with binding.

---

<a id="handlertransportcreate-compact"></a>
#### 创建传输处理器 (Compact)
**描述：** 创建传输请求. object_type（对象类型）: not used. Required: 描述*. Optional: transport_type(workbench|customizing), target_system, owner. Response: JSON.

**来源：** `src/handlers/compact/high/handle创建传输处理器.ts`

**参数：**
- `描述` （字符串，必填） - Transport 描述.
- `owner` （字符串，可选） - Transport owner user.
- `target_system` （字符串，可选） - Target system id.
- `transport_type` （字符串，可选，默认值：） - Transport type.

---

<a id="handlerunittestresult-compact"></a>
#### 单元测试结果处理器 (Compact)
**描述：** ABAP Unit result. object_type（对象类型）: not used. Required: run_id*. Optional: with_navigation_uris, format(abapunit|junit). Response: JSON.

**来源：** `src/handlers/compact/high/handle单元测试结果处理器.ts`

**参数：**
- `format` （字符串，可选） - Result format.
- `run_id` （字符串，必填） - Unit test run id.
- `with_navigation_uris` （布尔值，可选，默认值：） - Include ADT navigation URIs in the result payload.

---

<a id="handlerunittestrun-compact"></a>
#### 单元测试运行处理器 (Compact)
**描述：** ABAP Unit run. object_type（对象类型）: not used. Required: tests[]{container_class*, test_class*}. Optional: title, context, scope, risk_level, duration. Response: JSON.

**来源：** `src/handlers/compact/high/handle单元测试运行处理器.ts`

**参数：**
- `context` （字符串，可选） - Run context label.
- `duration` （对象，可选） - Allowed duration classes.
- `risk_level` （对象，可选） - Allowed risk levels.
- `scope` （对象，可选） - ABAP Unit scope flags.
- `tests` (array, required) - List of test classes to run.
- `title` （字符串，可选） - Run title shown in ABAP Unit logs.

---

<a id="handlerunitteststatus-compact"></a>
#### 单元测试状态处理器 (Compact)
**描述：** ABAP Unit status. object_type（对象类型）: not used. Required: run_id*. Optional: with_long_polling. Response: JSON.

**来源：** `src/handlers/compact/high/handle单元测试状态处理器.ts`

**参数：**
- `run_id` （字符串，必填） - Unit test run id.
- `with_long_polling` （布尔值，可选，默认值：） - Use long polling while waiting for completion.

---

<a id="handlerunlock-compact"></a>
#### 解锁处理器 (Compact)
**描述：** Unlock operation. object_type（对象类型） required: CLASS(object_name*, lock_handle*, session_id*), PROGRAM(object_name*, lock_handle*, session_id*), INTERFACE(object_name*, lock_handle*, session_id*), FUNCTION_GROUP(object_name*, lock_handle*, session_id*), FUNCTION_MODULE(object_name*, lock_handle*, session_id*), TABLE(object_name*, lock_handle*, session_id*), STRUCTURE(object_name*, lock_handle*, session_id*), VIEW(object_name*, lock_handle*, session_id*), DOMAIN(object_name*, lock_handle*, session_id*), DATA_ELEMENT(object_name*, lock_handle*, session_id*), PACKAGE(object_name*, lock_handle*, session_id*), BEHAVIOR_DEFINITION(object_name*, lock_handle*, session_id*), BEHAVIOR_IMPLEMENTATION(object_name*, lock_handle*, session_id*), METADATA_EXTENSION(object_name*, lock_handle*, session_id*).

**来源：** `src/handlers/compact/high/handle解锁处理器.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle returned by lock.
- `session_id` （字符串，必填） - ADT session id used during lock.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful unlock flow.

---

<a id="handlerupdate-compact"></a>
#### 更新处理器 (Compact)
**描述：** Update operation. object_type（对象类型） required: PACKAGE(package_name*), DOMAIN(domain_name*), DATA_ELEMENT(data_element_name*), TABLE(table_name*), STRUCTURE(structure_name*), VIEW(view_name*), SERVICE_DEFINITION(service_definition_name*), SERVICE_BINDING(service_binding_name*), CLASS(class_name*), LOCAL_TEST_CLASS(class_name*), LOCAL_TYPES(class_name*), LOCAL_DEFINITIONS(class_name*), LOCAL_MACROS(class_name*), PROGRAM(program_name*), INTERFACE(interface_name*), FUNCTION_GROUP(function_group_name*), FUNCTION_MODULE(function_module_name*, function_group_name*), BEHAVIOR_DEFINITION(behavior_definition_name*), BEHAVIOR_IMPLEMENTATION(behavior_implementation_name*), METADATA_EXTENSION(元数据_extension_name*), UNIT_TEST(run_id*), CDS_UNIT_TEST(run_id*).

**来源：** `src/handlers/compact/high/handle更新处理器.ts`

**参数：**
- `activate` （布尔值，可选） - Activate object after update.
- `class_name` （字符串，可选） - ABAP 类 name.
- `conversion_exit` （字符串，可选） - Conversion exit name.
- `datatype` （字符串，可选） - ABAP data type.
- `decimals` （数字，可选） - Decimal places.
- `描述` （字符串，可选） - Human-readable object 描述.
- `domain_name` （字符串，可选） - ABAP 域 name.
- `fixed_values` （数组，可选） - Domain fixed values list.
- `function_group_name` （字符串，可选） - ABAP 函数组 name.
- `function_module_name` （字符串，可选） - ABAP 函数模块 name.
- `length` （数字，可选） - Length for typed artifacts.
- `lowercase` （布尔值，可选） - Allow lowercase values (domain setting).
- `object_type（对象类型）` (any, required) - 
- `package_name` （字符串，可选） - ABAP 包 name.
- `program_name` （字符串，可选） - ABAP 程序 name.
- `sign_exists` （布尔值，可选） - Allow signed values (domain setting).
- `source_code` （字符串，可选） - ABAP 源代码 payload.
- `transport_request` （字符串，可选） - 传输请求 id (if required by system).
- `value_table` （字符串，可选） - Foreign key value table.

---

<a id="handlervalidate-compact"></a>
#### 验证处理器 (Compact)
**描述：** Validate before create only. object_type（对象类型） required: CLASS(object_name*), PROGRAM(object_name*), INTERFACE(object_name*), FUNCTION_GROUP(object_name*), FUNCTION_MODULE(object_name*), TABLE(object_name*), STRUCTURE(object_name*), VIEW(object_name*), DOMAIN(object_name*), DATA_ELEMENT(object_name*), PACKAGE(object_name*), BEHAVIOR_DEFINITION(object_name*), BEHAVIOR_IMPLEMENTATION(object_name*), METADATA_EXTENSION(object_name*), SERVICE_BINDING(object_name*=service_binding_name*, service_definition_name*).

**来源：** `src/handlers/compact/high/handle验证处理器.ts`

**参数：**
- `behavior_definition` （字符串，可选） - Optional behavior definition name, used when validating behavior implementation.
- `描述` （字符串，可选） - Optional object 描述 used during validation.
- `implementation_type` （字符串，可选） - Optional implementation type, used for behavior implementation validation.
- `object_name` （字符串，必填） - Required 对象名称. For SERVICE_BINDING this is the service binding name.
- `object_type（对象类型）` （字符串，必填） - 对象类型 to validate before create. Supported: CLASS, PROGRAM, INTERFACE, FUNCTION_GROUP, FUNCTION_MODULE, TABLE, STRUCTURE, VIEW, DOMAIN, DATA_ELEMENT, PACKAGE, BEHAVIOR_DEFINITION, BEHAVIOR_IMPLEMENTATION, METADATA_EXTENSION, SERVICE_BINDING.
- `package_name` （字符串，可选） - Optional package context for validation (especially for create scenarios).
- `root_entity` （字符串，可选） - Optional CDS root entity name, used for behavior-related validation.
- `service_binding_version` （字符串，可选） - Optional service binding version for SERVICE_BINDING.
- `service_definition_name` （字符串，可选） - Required when object_type（对象类型）=SERVICE_BINDING. Service definition paired with the binding.
- `session_id` （字符串，可选） - Optional ADT session id for stateful validation flow.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful validation flow.

---

*Last updated: 2026-03-14*
