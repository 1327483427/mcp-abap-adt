# 高级工具 - MCP ABAP ADT 服务器

Generated from code in `src/handlers/**` (not from docs).

- 级别：高级
- 工具总数：113

## 导航

- [高级 Group](#高级-group)
  - [行为定义](#高级-behavior-definition)
    - [CreateBehaviorDefinition](#createbehaviordefinition-高级-behavior-definition)
    - [DeleteBehaviorDefinition](#deletebehaviordefinition-高级-behavior-definition)
    - [GetBehaviorDefinition](#getbehaviordefinition-高级-behavior-definition)
    - [UpdateBehaviorDefinition](#updatebehaviordefinition-高级-behavior-definition)
  - [行为实现](#高级-behavior-implementation)
    - [CreateBehaviorImplementation](#createbehaviorimplementation-高级-behavior-implementation)
    - [DeleteBehaviorImplementation](#deletebehaviorimplementation-高级-behavior-implementation)
    - [GetBehaviorImplementation](#getbehaviorimplementation-高级-behavior-implementation)
    - [UpdateBehaviorImplementation](#updatebehaviorimplementation-高级-behavior-implementation)
  - [Class](#高级-class)
    - [CreateClass](#createclass-高级-class)
    - [DeleteClass](#deleteclass-高级-class)
    - [DeleteLocalDefinitions](#deletelocaldefinitions-高级-class)
    - [DeleteLocalMacros](#deletelocalmacros-高级-class)
    - [DeleteLocalTestClass](#deletelocaltestclass-高级-class)
    - [DeleteLocalTypes](#deletelocaltypes-高级-class)
    - [GetClass](#getclass-高级-class)
    - [GetLocalDefinitions](#getlocaldefinitions-高级-class)
    - [GetLocalMacros](#getlocalmacros-高级-class)
    - [GetLocalTestClass](#getlocaltestclass-高级-class)
    - [GetLocalTypes](#getlocaltypes-高级-class)
    - [UpdateClass](#updateclass-高级-class)
    - [UpdateLocalDefinitions](#updatelocaldefinitions-高级-class)
    - [UpdateLocalMacros](#updatelocalmacros-高级-class)
    - [UpdateLocalTestClass](#updatelocaltestclass-高级-class)
    - [UpdateLocalTypes](#updatelocaltypes-高级-class)
  - [Compact](#高级-compact)
    - [激活处理器](#handleractivate-高级-compact)
    - [CDS单元测试结果处理器](#handlercdsunittestresult-高级-compact)
    - [CDS单元测试状态处理器](#handlercdsunitteststatus-高级-compact)
    - [检查处理器](#handlercheckrun-高级-compact)
    - [创建处理器](#handlercreate-高级-compact)
    - [删除处理器](#handlerdelete-高级-compact)
    - [转储列表处理器](#handlerdumplist-高级-compact)
    - [转储查看处理器](#handlerdumpview-高级-compact)
    - [获取处理器](#handlerget-高级-compact)
    - [锁定处理器](#handlerlock-高级-compact)
    - [性能跟踪列表处理器](#handlerprofilelist-高级-compact)
    - [性能跟踪运行处理器](#handlerprofilerun-高级-compact)
    - [性能跟踪查看处理器](#handlerprofileview-高级-compact)
    - [服务绑定类型列表处理器](#handlerservicebindinglisttypes-高级-compact)
    - [服务绑定验证处理器](#handlerservicebindingvalidate-高级-compact)
    - [创建传输处理器](#handlertransportcreate-高级-compact)
    - [单元测试结果处理器](#handlerunittestresult-高级-compact)
    - [单元测试运行处理器](#handlerunittestrun-高级-compact)
    - [单元测试状态处理器](#handlerunitteststatus-高级-compact)
    - [解锁处理器](#handlerunlock-高级-compact)
    - [更新处理器](#handlerupdate-高级-compact)
    - [验证处理器](#handlervalidate-高级-compact)
  - [Data Element](#高级-data-element)
    - [CreateDataElement](#createdataelement-高级-data-element)
    - [DeleteDataElement](#deletedataelement-高级-data-element)
    - [GetDataElement](#getdataelement-高级-data-element)
    - [UpdateDataElement](#updatedataelement-高级-data-element)
  - [Ddlx](#高级-ddlx)
    - [CreateMetadataExtension](#create元数据extension-高级-ddlx)
    - [UpdateMetadataExtension](#update元数据extension-高级-ddlx)
  - [Domain](#高级-domain)
    - [CreateDomain](#createdomain-高级-domain)
    - [DeleteDomain](#deletedomain-高级-domain)
    - [GetDomain](#getdomain-高级-domain)
    - [UpdateDomain](#updatedomain-高级-domain)
  - [Function](#高级-function)
    - [CreateFunctionGroup](#createfunctiongroup-高级-function)
    - [CreateFunctionModule](#createfunctionmodule-高级-function)
    - [UpdateFunctionGroup](#updatefunctiongroup-高级-function)
    - [UpdateFunctionModule](#updatefunctionmodule-高级-function)
  - [Function Group](#高级-function-group)
    - [DeleteFunctionGroup](#deletefunctiongroup-高级-function-group)
    - [GetFunctionGroup](#getfunctiongroup-高级-function-group)
  - [Function Module](#高级-function-module)
    - [DeleteFunctionModule](#deletefunctionmodule-高级-function-module)
    - [GetFunctionModule](#getfunctionmodule-高级-function-module)
  - [Interface](#高级-interface)
    - [CreateInterface](#createinterface-高级-interface)
    - [DeleteInterface](#deleteinterface-高级-interface)
    - [GetInterface](#getinterface-高级-interface)
    - [UpdateInterface](#updateinterface-高级-interface)
  - [Metadata Extension](#高级-元数据-extension)
    - [DeleteMetadataExtension](#delete元数据extension-高级-元数据-extension)
    - [GetMetadataExtension](#get元数据extension-高级-元数据-extension)
  - [Package](#高级-package)
    - [CreatePackage](#createpackage-高级-package)
    - [GetPackage](#getpackage-高级-package)
  - [Program](#高级-program)
    - [CreateProgram](#createprogram-高级-program)
    - [DeleteProgram](#deleteprogram-高级-program)
    - [GetProgram](#getprogram-高级-program)
    - [UpdateProgram](#updateprogram-高级-program)
  - [Service Binding](#高级-service-binding)
    - [CreateServiceBinding](#createservicebinding-高级-service-binding)
    - [DeleteServiceBinding](#deleteservicebinding-高级-service-binding)
    - [GetServiceBinding](#getservicebinding-高级-service-binding)
    - [ListServiceBindingTypes](#listservicebindingtypes-高级-service-binding)
    - [UpdateServiceBinding](#updateservicebinding-高级-service-binding)
    - [ValidateServiceBinding](#validateservicebinding-高级-service-binding)
  - [Service Definition](#高级-service-definition)
    - [CreateServiceDefinition](#createservicedefinition-高级-service-definition)
    - [DeleteServiceDefinition](#deleteservicedefinition-高级-service-definition)
    - [GetServiceDefinition](#getservicedefinition-高级-service-definition)
    - [UpdateServiceDefinition](#updateservicedefinition-高级-service-definition)
  - [Structure](#高级-structure)
    - [CreateStructure](#createstructure-高级-structure)
    - [DeleteStructure](#deletestructure-高级-structure)
    - [GetStructure](#getstructure-高级-structure)
    - [UpdateStructure](#updatestructure-高级-structure)
  - [System](#高级-system)
    - [GetPackageTree](#getpackagetree-高级-system)
  - [Table](#高级-table)
    - [CreateTable](#createtable-高级-table)
    - [DeleteTable](#deletetable-高级-table)
    - [GetTable](#gettable-高级-table)
    - [UpdateTable](#updatetable-高级-table)
  - [Transport](#高级-transport)
    - [CreateTransport](#createtransport-高级-transport)
  - [Unit Test](#高级-unit-test)
    - [CreateCdsUnitTest](#createcdsunittest-高级-unit-test)
    - [CreateUnitTest](#createunittest-高级-unit-test)
    - [DeleteCdsUnitTest](#deletecdsunittest-高级-unit-test)
    - [DeleteUnitTest](#deleteunittest-高级-unit-test)
    - [GetCdsUnitTest](#getcdsunittest-高级-unit-test)
    - [GetCdsUnitTestResult](#getcdsunittestresult-高级-unit-test)
    - [GetCdsUnitTestStatus](#getcdsunitteststatus-高级-unit-test)
    - [GetUnitTest](#getunittest-高级-unit-test)
    - [GetUnitTestResult](#getunittestresult-高级-unit-test)
    - [GetUnitTestStatus](#getunitteststatus-高级-unit-test)
    - [RunUnitTest](#rununittest-高级-unit-test)
    - [UpdateCdsUnitTest](#updatecdsunittest-高级-unit-test)
    - [UpdateUnitTest](#updateunittest-高级-unit-test)
  - [View](#高级-view)
    - [CreateView](#createview-高级-view)
    - [DeleteView](#deleteview-高级-view)
    - [GetView](#getview-高级-view)
    - [UpdateView](#updateview-高级-view)

---

<a id="高级-group"></a>
## 高级 Group

<a id="高级-behavior-definition"></a>
### 高级 / 行为定义

<a id="createbehaviordefinition-高级-behavior-definition"></a>
#### CreateBehaviorDefinition （高级 / 行为定义)
**描述：** Create a new ABAP 行为定义 (BDEF) in SAP 系统.

**来源：** `src/handlers/behavior_definition/high/handleCreateBehaviorDefinition.ts`

**参数：**
- `activate` （布尔值，可选） - Activate after creation. Default: true
- `描述` （字符串，可选） - Description
- `implementation_type` （字符串，必填） - Implementation type: 
- `name` （字符串，必填） - 行为定义 name (usually same as Root Entity name)
- `package_name` （字符串，必填） - 包名称
- `root_entity` （字符串，必填） - Root Entity name (CDS 视图名称)
- `transport_request` （字符串，可选） - 传输请求 number

---

<a id="deletebehaviordefinition-高级-behavior-definition"></a>
#### DeleteBehaviorDefinition （高级 / 行为定义)
**描述：** Delete an ABAP 行为定义 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/behavior_definition/high/handleDeleteBehaviorDefinition.ts`

**参数：**
- `behavior_definition_name` （字符串，必填） - BehaviorDefinition name （例如：Z_MY_BEHAVIORDEFINITION).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getbehaviordefinition-高级-behavior-definition"></a>
#### GetBehaviorDefinition （高级 / 行为定义)
**描述：** Retrieve ABAP 行为定义 definition. Supports reading active or inactive version.

**来源：** `src/handlers/behavior_definition/high/handleGetBehaviorDefinition.ts`

**参数：**
- `behavior_definition_name` （字符串，必填） - BehaviorDefinition name （例如：Z_MY_BEHAVIORDEFINITION).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updatebehaviordefinition-高级-behavior-definition"></a>
#### UpdateBehaviorDefinition （高级 / 行为定义)
**描述：** Update 源代码 of an ABAP 行为定义.

**来源：** `src/handlers/behavior_definition/high/handleUpdateBehaviorDefinition.ts`

**参数：**
- `activate` （布尔值，可选） - Activate after update. Default: true
- `lock_handle` （字符串，可选） - Lock handle from LockObject. If not provided, will attempt to lock internally (not recommended for stateful flows).
- `name` （字符串，必填） - 行为定义 name
- `source_code` （字符串，必填） - New 源代码
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="高级-behavior-implementation"></a>
### 高级 / 行为实现

<a id="createbehaviorimplementation-高级-behavior-implementation"></a>
#### CreateBehaviorImplementation （高级 / 行为实现)
**描述：** Create a new ABAP 行为实现 class for a behavior definition. Creates the object in initial state. Use UpdateBehaviorImplementation to set implementation code afterwards.

**来源：** `src/handlers/behavior_implementation/high/handleCreateBehaviorImplementation.ts`

**参数：**
- `behavior_definition` （字符串，必填） - 行为定义 name （例如：ZI_MY_ENTITY). The behavior definition must exist.
- `class_name` （字符串，必填） - 行为实现 class name （例如：ZBP_MY_ENTITY). Must follow SAP naming conventions (typically starts with ZBP_ for behavior implementations).
- `描述` （字符串，可选） - Class 描述. If not provided, class_name will be used.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletebehaviorimplementation-高级-behavior-implementation"></a>
#### DeleteBehaviorImplementation （高级 / 行为实现)
**描述：** Delete an ABAP 行为实现 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/behavior_implementation/high/handleDeleteBehaviorImplementation.ts`

**参数：**
- `behavior_implementation_name` （字符串，必填） - BehaviorImplementation name （例如：Z_MY_BEHAVIORIMPLEMENTATION).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getbehaviorimplementation-高级-behavior-implementation"></a>
#### GetBehaviorImplementation （高级 / 行为实现)
**描述：** Retrieve ABAP 行为实现 definition. Supports reading active or inactive version.

**来源：** `src/handlers/behavior_implementation/high/handleGetBehaviorImplementation.ts`

**参数：**
- `behavior_implementation_name` （字符串，必填） - BehaviorImplementation name （例如：Z_MY_BEHAVIORIMPLEMENTATION).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updatebehaviorimplementation-高级-behavior-implementation"></a>
#### UpdateBehaviorImplementation （高级 / 行为实现)
**描述：** Update 源代码 of an existing ABAP 行为实现 class. Updates both main source (with FOR BEHAVIOR OF clause) and implementations include. Uses stateful session with proper lock/unlock mechanism.

**来源：** `src/handlers/behavior_implementation/high/handleUpdateBehaviorImplementation.ts`

**参数：**
- `activate` （布尔值，可选） - Activate behavior implementation after update. Default: true.
- `behavior_definition` （字符串，必填） - 行为定义 name （例如：ZI_MY_ENTITY). Must match the behavior definition used when creating the class.
- `class_name` （字符串，必填） - 行为实现 class name （例如：ZBP_MY_ENTITY). Must exist in the system.
- `implementation_code` （字符串，必填） - Implementation code for the implementations include. Contains the actual behavior implementation methods.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="高级-class"></a>
### 高级 / 类

<a id="createclass-高级-class"></a>
#### CreateClass （高级 / Class)
**描述：** Create a new ABAP 类 in SAP 系统. Creates the class object in initial state. Use UpdateClass to set 源代码 afterwards.

**来源：** `src/handlers/class/high/handleCreateClass.ts`

**参数：**
- `abstract` （布尔值，可选） - Mark class as abstract. Default: false
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_TEST_CLASS_001).
- `create_protected` （布尔值，可选） - Protected constructor. Default: false
- `描述` （字符串，可选） - Class 描述 (defaults to class_name).
- `final` （布尔值，可选） - Mark class as final. Default: false
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LAB, $TMP).
- `superclass` （字符串，可选） - Optional superclass name.
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).

---

<a id="deleteclass-高级-class"></a>
#### DeleteClass （高级 / Class)
**描述：** Delete an ABAP 类 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/class/high/handleDeleteClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="deletelocaldefinitions-高级-class"></a>
#### DeleteLocalDefinitions （高级 / Class)
**描述：** Delete local definitions from an ABAP 类 by clearing the definitions include. Manages lock, update, unlock, and optional activation.

**来源：** `src/handlers/class/high/handleDeleteLocalDefinitions.ts`

**参数：**
- `activate_on_delete` （布尔值，可选，默认值：） - Activate parent class after deleting. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `transport_request` （字符串，可选） - 传输请求 number.

---

<a id="deletelocalmacros-高级-class"></a>
#### DeleteLocalMacros （高级 / Class)
**描述：** Delete local macros from an ABAP 类 by clearing the macros include. Manages lock, update, unlock, and optional activation. Note: Macros are supported in older ABAP versions but not in newer ones.

**来源：** `src/handlers/class/high/handleDeleteLocalMacros.ts`

**参数：**
- `activate_on_delete` （布尔值，可选，默认值：） - Activate parent class after deleting. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `transport_request` （字符串，可选） - 传输请求 number.

---

<a id="deletelocaltestclass-高级-class"></a>
#### DeleteLocalTestClass （高级 / Class)
**描述：** Delete a local test class from an ABAP 类 by clearing the testclasses include. Manages lock, update, unlock, and optional activation of parent class.

**来源：** `src/handlers/class/high/handleDeleteLocalTestClass.ts`

**参数：**
- `activate_on_delete` （布尔值，可选，默认值：） - Activate parent class after deleting test class. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable objects).

---

<a id="deletelocaltypes-高级-class"></a>
#### DeleteLocalTypes （高级 / Class)
**描述：** Delete local types from an ABAP 类 by clearing the implementations include. Manages lock, update, unlock, and optional activation.

**来源：** `src/handlers/class/high/handleDeleteLocalTypes.ts`

**参数：**
- `activate_on_delete` （布尔值，可选，默认值：） - Activate parent class after deleting. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `transport_request` （字符串，可选） - 传输请求 number.

---

<a id="getclass-高级-class"></a>
#### GetClass （高级 / Class)
**描述：** Retrieve ABAP 类 源代码. Supports reading active or inactive version.

**来源：** `src/handlers/class/high/handleGetClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="getlocaldefinitions-高级-class"></a>
#### GetLocalDefinitions （高级 / Class)
**描述：** Retrieve local definitions 源代码 from a class (definitions include). Supports reading active or inactive version.

**来源：** `src/handlers/class/high/handleGetLocalDefinitions.ts`

**参数：**
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="getlocalmacros-高级-class"></a>
#### GetLocalMacros （高级 / Class)
**描述：** Retrieve local macros 源代码 from a class (macros include). Supports reading active or inactive version. Note: Macros are supported in older ABAP versions but not in newer ones.

**来源：** `src/handlers/class/high/handleGetLocalMacros.ts`

**参数：**
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="getlocaltestclass-高级-class"></a>
#### GetLocalTestClass （高级 / Class)
**描述：** Retrieve local test class 源代码 from a class. Supports reading active or inactive version.

**来源：** `src/handlers/class/high/handleGetLocalTestClass.ts`

**参数：**
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="getlocaltypes-高级-class"></a>
#### GetLocalTypes （高级 / Class)
**描述：** Retrieve local types 源代码 from a class (implementations include). Supports reading active or inactive version.

**来源：** `src/handlers/class/high/handleGetLocalTypes.ts`

**参数：**
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updateclass-高级-class"></a>
#### UpdateClass （高级 / Class)
**描述：** Update 源代码 of an existing ABAP 类. Locks, checks, updates, unlocks, and optionally activates.

**来源：** `src/handlers/class/high/handleUpdateClass.ts`

**参数：**
- `activate` （布尔值，可选） - Activate after update. Default: false.
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_TEST_CLASS_001).
- `source_code` （字符串，必填） - Complete ABAP 类 源代码.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="updatelocaldefinitions-高级-class"></a>
#### UpdateLocalDefinitions （高级 / Class)
**描述：** Update local definitions in an ABAP 类 (definitions include). Manages lock, check, update, unlock, and optional activation.

**来源：** `src/handlers/class/high/handleUpdateLocalDefinitions.ts`

**参数：**
- `activate_on_update` （布尔值，可选，默认值：） - Activate parent class after updating. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `definitions_code` （字符串，必填） - Updated 源代码 for local definitions.
- `transport_request` （字符串，可选） - 传输请求 number.

---

<a id="updatelocalmacros-高级-class"></a>
#### UpdateLocalMacros （高级 / Class)
**描述：** Update local macros in an ABAP 类 (macros include). Manages lock, check, update, unlock, and optional activation. Note: Macros are supported in older ABAP versions but not in newer ones.

**来源：** `src/handlers/class/high/handleUpdateLocalMacros.ts`

**参数：**
- `activate_on_update` （布尔值，可选，默认值：） - Activate parent class after updating. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `macros_code` （字符串，必填） - Updated 源代码 for local macros.
- `transport_request` （字符串，可选） - 传输请求 number.

---

<a id="updatelocaltestclass-高级-class"></a>
#### UpdateLocalTestClass （高级 / Class)
**描述：** Update a local test class in an ABAP 类. Manages lock, check, update, unlock, and optional activation of parent class.

**来源：** `src/handlers/class/high/handleUpdateLocalTestClass.ts`

**参数：**
- `activate_on_update` （布尔值，可选，默认值：） - Activate parent class after updating test class. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `test_class_code` （字符串，必填） - Updated 源代码 for the local test class.
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable objects).

---

<a id="updatelocaltypes-高级-class"></a>
#### UpdateLocalTypes （高级 / Class)
**描述：** Update local types in an ABAP 类 (implementations include). Manages lock, check, update, unlock, and optional activation.

**来源：** `src/handlers/class/high/handleUpdateLocalTypes.ts`

**参数：**
- `activate_on_update` （布尔值，可选，默认值：） - Activate parent class after updating. Default: false
- `class_name` （字符串，必填） - Parent class name （例如：ZCL_MY_CLASS).
- `local_types_code` （字符串，必填） - Updated 源代码 for local types.
- `transport_request` （字符串，可选） - 传输请求 number.

---

<a id="高级-compact"></a>
### 高级 / Compact

<a id="handleractivate-高级-compact"></a>
#### 激活处理器 （高级 / Compact)
**描述：** Activate operation. Single mode(object_name*, object_adt_type*). Batch mode(objects[].name*, objects[].type*).

**来源：** `src/handlers/compact/high/handle激活处理器.ts`

**参数：**
- `object_adt_type` （字符串，可选） - ADT 对象类型 code (例如 CLAS/OC, PROG/P). Required for single-object activation form.
- `object_name` （字符串，可选） - 对象名称 for single-object activation form.
- `object_type（对象类型）` (any, optional) - 
- `objects` （数组，可选） - Explicit objects list for batch activation.
- `preaudit` （布尔值，可选） - Run pre-audit checks before activation.

---

<a id="handlercdsunittestresult-高级-compact"></a>
#### CDS单元测试结果处理器 （高级 / Compact)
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

<a id="handlercdsunitteststatus-高级-compact"></a>
#### CDS单元测试状态处理器 （高级 / Compact)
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

<a id="handlercheckrun-高级-compact"></a>
#### 检查处理器 （高级 / Compact)
**描述：** CheckRun operation (syntax, no activation). object_type（对象类型） required: CLASS(object_name*), PROGRAM(object_name*), INTERFACE(object_name*), FUNCTION_GROUP(object_name*), FUNCTION_MODULE(object_name*), TABLE(object_name*), STRUCTURE(object_name*), VIEW(object_name*), DOMAIN(object_name*), DATA_ELEMENT(object_name*), PACKAGE(object_name*), BEHAVIOR_DEFINITION(object_name*), BEHAVIOR_IMPLEMENTATION(object_name*), METADATA_EXTENSION(object_name*).

**来源：** `src/handlers/compact/high/handle检查处理器.ts`

**参数：**
- `session_id` （字符串，可选） - Optional ADT session id for stateful check flow.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful check flow.
- `version` （字符串，可选，默认值：） - Version to syntax-check.

---

<a id="handlercreate-高级-compact"></a>
#### 创建处理器 （高级 / Compact)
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

<a id="handlerdelete-高级-compact"></a>
#### 删除处理器 （高级 / Compact)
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

<a id="handlerdumplist-高级-compact"></a>
#### 转储列表处理器 （高级 / Compact)
**描述：** Runtime dump list. object_type（对象类型）: not used. Required: none. Optional: user, inlinecount, top, skip, orderby. Response: JSON.

**来源：** `src/handlers/compact/high/handle转储列表处理器.ts`

**参数：**
- `inlinecount` （字符串，可选） - Include total count in response.
- `orderby` （字符串，可选） - Sort expression.
- `skip` （数字，可选） - Offset for pagination.
- `top` （数字，可选） - Limit number of returned dumps.
- `user` （字符串，可选） - Filter dumps by user.

---

<a id="handlerdumpview-高级-compact"></a>
#### 转储查看处理器 （高级 / Compact)
**描述：** Runtime dump view. object_type（对象类型）: not used. Required: dump_id*. Optional: view(default|summary|formatted). Response: JSON.

**来源：** `src/handlers/compact/high/handle转储查看处理器.ts`

**参数：**
- `dump_id` （字符串，必填） - Runtime dump id.
- `view` （字符串，可选，默认值：） - Dump rendering mode.

---

<a id="handlerget-高级-compact"></a>
#### 获取处理器 （高级 / Compact)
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

<a id="handlerlock-高级-compact"></a>
#### 锁定处理器 （高级 / Compact)
**描述：** Lock operation. object_type（对象类型） required: CLASS(object_name*), PROGRAM(object_name*), INTERFACE(object_name*), FUNCTION_GROUP(object_name*), FUNCTION_MODULE(object_name*), TABLE(object_name*), STRUCTURE(object_name*), VIEW(object_name*), DOMAIN(object_name*), DATA_ELEMENT(object_name*), PACKAGE(object_name*), BEHAVIOR_DEFINITION(object_name*), BEHAVIOR_IMPLEMENTATION(object_name*), METADATA_EXTENSION(object_name*).

**来源：** `src/handlers/compact/high/handle锁定处理器.ts`

**参数：**
- `session_id` （字符串，可选） - Optional ADT session id for stateful lock flow.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful lock flow.
- `super_package` （字符串，可选） - Super package context when relevant.

---

<a id="handlerprofilelist-高级-compact"></a>
#### 性能跟踪列表处理器 （高级 / Compact)
**描述：** Runtime profiling list. object_type（对象类型）: not used. Required: none. Response: JSON.

**来源：** `src/handlers/compact/high/handle性能跟踪列表处理器.ts`

**参数：**
- See schema reference `compactProfileListSchema` in source file

---

<a id="handlerprofilerun-高级-compact"></a>
#### 性能跟踪运行处理器 （高级 / Compact)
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

<a id="handlerprofileview-高级-compact"></a>
#### 性能跟踪查看处理器 （高级 / Compact)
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

<a id="handlerservicebindinglisttypes-高级-compact"></a>
#### 服务绑定类型列表处理器 （高级 / Compact)
**描述：** Service binding types list. object_type（对象类型）: not used. Required: none. Optional: response_format(xml|json|plain). Response: XML/JSON/plain by response_format.

**来源：** `src/handlers/compact/high/handle服务绑定类型列表处理器.ts`

**参数：**
- `response_format` （字符串，可选，默认值：） - Response format for protocol types list.

---

<a id="handlerservicebindingvalidate-高级-compact"></a>
#### 服务绑定验证处理器 （高级 / Compact)
**描述：** Service binding validate before create. object_type（对象类型）: not used. Required: service_binding_name*, service_definition_name*. Optional: service_binding_version, package_name, 描述. Response: JSON.

**来源：** `src/handlers/compact/high/handle服务绑定验证处理器.ts`

**参数：**
- `描述` （字符串，可选） - Binding 描述.
- `package_name` （字符串，可选） - Target 包名称.
- `service_binding_name` （字符串，必填） - 服务绑定名称 to validate.
- `service_binding_version` （字符串，可选） - Service binding version.
- `service_definition_name` （字符串，必填） - 服务定义名称 to pair with binding.

---

<a id="handlertransportcreate-高级-compact"></a>
#### 创建传输处理器 （高级 / Compact)
**描述：** 创建传输请求. object_type（对象类型）: not used. Required: 描述*. Optional: transport_type(workbench|customizing), target_system, owner. Response: JSON.

**来源：** `src/handlers/compact/high/handle创建传输处理器.ts`

**参数：**
- `描述` （字符串，必填） - Transport 描述.
- `owner` （字符串，可选） - Transport owner user.
- `target_system` （字符串，可选） - Target system id.
- `transport_type` （字符串，可选，默认值：） - Transport type.

---

<a id="handlerunittestresult-高级-compact"></a>
#### 单元测试结果处理器 （高级 / Compact)
**描述：** ABAP Unit result. object_type（对象类型）: not used. Required: run_id*. Optional: with_navigation_uris, format(abapunit|junit). Response: JSON.

**来源：** `src/handlers/compact/high/handle单元测试结果处理器.ts`

**参数：**
- `format` （字符串，可选） - Result format.
- `run_id` （字符串，必填） - Unit test run id.
- `with_navigation_uris` （布尔值，可选，默认值：） - Include ADT navigation URIs in the result payload.

---

<a id="handlerunittestrun-高级-compact"></a>
#### 单元测试运行处理器 （高级 / Compact)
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

<a id="handlerunitteststatus-高级-compact"></a>
#### 单元测试状态处理器 （高级 / Compact)
**描述：** ABAP Unit status. object_type（对象类型）: not used. Required: run_id*. Optional: with_long_polling. Response: JSON.

**来源：** `src/handlers/compact/high/handle单元测试状态处理器.ts`

**参数：**
- `run_id` （字符串，必填） - Unit test run id.
- `with_long_polling` （布尔值，可选，默认值：） - Use long polling while waiting for completion.

---

<a id="handlerunlock-高级-compact"></a>
#### 解锁处理器 （高级 / Compact)
**描述：** Unlock operation. object_type（对象类型） required: CLASS(object_name*, lock_handle*, session_id*), PROGRAM(object_name*, lock_handle*, session_id*), INTERFACE(object_name*, lock_handle*, session_id*), FUNCTION_GROUP(object_name*, lock_handle*, session_id*), FUNCTION_MODULE(object_name*, lock_handle*, session_id*), TABLE(object_name*, lock_handle*, session_id*), STRUCTURE(object_name*, lock_handle*, session_id*), VIEW(object_name*, lock_handle*, session_id*), DOMAIN(object_name*, lock_handle*, session_id*), DATA_ELEMENT(object_name*, lock_handle*, session_id*), PACKAGE(object_name*, lock_handle*, session_id*), BEHAVIOR_DEFINITION(object_name*, lock_handle*, session_id*), BEHAVIOR_IMPLEMENTATION(object_name*, lock_handle*, session_id*), METADATA_EXTENSION(object_name*, lock_handle*, session_id*).

**来源：** `src/handlers/compact/high/handle解锁处理器.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle returned by lock.
- `session_id` （字符串，必填） - ADT session id used during lock.
- `session_state` （对象，可选） - Optional ADT session state container (cookies/CSRF) for stateful unlock flow.

---

<a id="handlerupdate-高级-compact"></a>
#### 更新处理器 （高级 / Compact)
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

<a id="handlervalidate-高级-compact"></a>
#### 验证处理器 （高级 / Compact)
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

<a id="高级-data-element"></a>
### 高级 / 数据元素

<a id="createdataelement-高级-data-element"></a>
#### CreateDataElement （高级 / Data Element)
**描述：** Create a new ABAP 数据元素 in SAP 系统 with all required steps: create, activate, and verify.

**来源：** `src/handlers/data_element/high/handleCreateDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - 数据元素名称 （例如：ZZ_E_TEST_001). Must follow SAP naming conventions.
- `data_type` （字符串，可选，默认值：） - Data type （例如：CHAR, NUMC) or domain name when type_kind is 
- `decimals` （数字，可选，默认值：） - Decimal places. Usually inherited from domain.
- `描述` （字符串，可选） - Data element 描述. If not provided, data_element_name will be used.
- `heading_label` （字符串，可选） - Heading field label (max 55 chars). Applied during update step after creation.
- `length` （数字，可选，默认值：） - Data type length. Usually inherited from domain.
- `long_label` （字符串，可选） - Long field label (max 40 chars). Applied during update step after creation.
- `medium_label` （字符串，可选） - Medium field label (max 20 chars). Applied during update step after creation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `search_help` （字符串，可选） - Search help name. Applied during update step after creation.
- `search_help_parameter` （字符串，可选） - Search help parameter. Applied during update step after creation.
- `set_get_parameter` （字符串，可选） - Set/Get parameter ID. Applied during update step after creation.
- `short_label` （字符串，可选） - Short field label (max 10 chars). Applied during update step after creation.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.
- `type_kind` （字符串，可选，默认值：） - Type kind: 
- `type_name` （字符串，可选） - Type name: domain name (when type_kind is 

---

<a id="deletedataelement-高级-data-element"></a>
#### DeleteDataElement （高级 / Data Element)
**描述：** Delete an ABAP 数据元素 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/data_element/high/handleDeleteDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - 数据元素名称 （例如：Z_MY_DATA_ELEMENT).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getdataelement-高级-data-element"></a>
#### GetDataElement （高级 / Data Element)
**描述：** Retrieve ABAP 数据元素 definition. Supports reading active or inactive version.

**来源：** `src/handlers/data_element/high/handleGetDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - 数据元素名称 （例如：Z_MY_DATA_ELEMENT).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updatedataelement-高级-data-element"></a>
#### UpdateDataElement （高级 / Data Element)
**描述：** 数据元素名称 to update （例如：ZZ_TEST_DTEL_01)

**来源：** `src/handlers/data_element/high/handleUpdateDataElement.ts`

**参数：**
- `activate` （布尔值，可选，默认值：）) - Activate data element after update (default: true)
- `data_element_name` （字符串，必填） - 数据元素名称 to update （例如：ZZ_TEST_DTEL_01)
- `data_type` （字符串，可选） - Data type (CHAR, NUMC, etc.) - for predefinedAbapType or refToPredefinedAbapType
- `decimals` （数字，可选） - Decimals - for predefinedAbapType or refToPredefinedAbapType
- `描述` （字符串，可选） - New data element 描述
- `field_label_heading` （字符串，可选） - Heading field label (max 55 chars)
- `field_label_long` （字符串，可选） - Long field label (max 40 chars)
- `field_label_medium` （字符串，可选） - Medium field label (max 20 chars)
- `field_label_short` （字符串，可选） - Short field label (max 10 chars)
- `length` （数字，可选） - Length - for predefinedAbapType or refToPredefinedAbapType
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `search_help` （字符串，可选） - Search help name
- `search_help_parameter` （字符串，可选） - Search help parameter
- `set_get_parameter` （字符串，可选） - Set/Get parameter ID
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.
- `type_kind` （字符串，可选，默认值：） - Type kind: domain, predefinedAbapType, refToPredefinedAbapType, refToDictionaryType, refToClifType
- `type_name` （字符串，可选） - Type name: domain name, data element name, or class name (depending on type_kind)

---

<a id="高级-ddlx"></a>
### 高级 / Ddlx

<a id="create元数据extension-高级-ddlx"></a>
#### CreateMetadataExtension （高级 / Ddlx)
**描述：** Create a new ABAP Metadata Extension (DDLX) in SAP 系统.

**来源：** `src/handlers/ddlx/high/handleCreateMetadataExtension.ts`

**参数：**
- `activate` （布尔值，可选） - Activate after creation. Default: true
- `描述` （字符串，可选） - Description
- `name` （字符串，必填） - Metadata Extension name
- `package_name` （字符串，必填） - 包名称
- `transport_request` （字符串，可选） - 传输请求 number

---

<a id="update元数据extension-高级-ddlx"></a>
#### UpdateMetadataExtension （高级 / Ddlx)
**描述：** Update 源代码 of an ABAP Metadata Extension.

**来源：** `src/handlers/ddlx/high/handleUpdateMetadataExtension.ts`

**参数：**
- `activate` （布尔值，可选） - Activate after update. Default: true
- `lock_handle` （字符串，可选） - Lock handle from LockObject. If not provided, will attempt to lock internally.
- `name` （字符串，必填） - Metadata Extension name
- `source_code` （字符串，必填） - New 源代码
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).

---

<a id="高级-domain"></a>
### 高级 / 域

<a id="createdomain-高级-domain"></a>
#### CreateDomain （高级 / Domain)
**描述：** Create a new ABAP 域 in SAP 系统 with all required steps: lock, create, check, unlock, activate, and verify.

**来源：** `src/handlers/domain/high/handleCreateDomain.ts`

**参数：**
- `activate` （布尔值，可选，默认值：）) - （可选） Activate domain after creation (default: true)
- `conversion_exit` （字符串，可选） - （可选） Conversion exit routine name (without CONVERSION_EXIT_ prefix)
- `datatype` （字符串，可选，默认值：） - （可选） Data type: CHAR, NUMC, DATS, TIMS, DEC, INT1, INT2, INT4, INT8, CURR, QUAN, etc.
- `decimals` （数字，可选，默认值：） - （可选） Decimal places (for DEC, CURR, QUAN types)
- `描述` （字符串，可选） - （可选） Domain 描述. If not provided, domain_name will be used.
- `domain_name` （字符串，必填） - 域名称 （例如：ZZ_TEST_0001). Must follow SAP naming conventions.
- `fixed_values` （数组，可选） - （可选） Array of fixed values for domain value range
- `length` （数字，可选，默认值：） - （可选） Field length (max depends on datatype)
- `lowercase` （布尔值，可选，默认值：） - （可选） Allow lowercase input
- `package_name` （字符串，可选） - （可选） 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `sign_exists` （布尔值，可选，默认值：） - （可选） Field has sign (+/-)
- `transport_request` （字符串，可选） - （可选） 传输请求 number （例如：E19K905635). Required for transportable packages.
- `value_table` （字符串，可选） - （可选） Value table name for foreign key relationship

---

<a id="deletedomain-高级-domain"></a>
#### DeleteDomain （高级 / Domain)
**描述：** Delete an ABAP 域 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/domain/high/handleDeleteDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_DOMAIN).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getdomain-高级-domain"></a>
#### GetDomain （高级 / Domain)
**描述：** Retrieve ABAP 域 definition. Supports reading active or inactive version.

**来源：** `src/handlers/domain/high/handleGetDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_DOMAIN).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updatedomain-高级-domain"></a>
#### UpdateDomain （高级 / Domain)
**描述：** 域名称 to update （例如：ZZ_TEST_0001)

**来源：** `src/handlers/domain/high/handleUpdateDomain.ts`

**参数：**
- `activate` （布尔值，可选，默认值：）) - Activate domain after update (default: true)
- `conversion_exit` （字符串，可选） - Conversion exit routine name (without CONVERSION_EXIT_ prefix)
- `datatype` （字符串，可选） - Data type: CHAR, NUMC, DATS, TIMS, DEC, INT1, INT2, INT4, INT8, CURR, QUAN, etc.
- `decimals` （数字，可选） - Decimal places (for DEC, CURR, QUAN types)
- `描述` （字符串，可选） - New domain 描述 （可选）
- `domain_name` （字符串，必填） - 域名称 to update （例如：ZZ_TEST_0001)
- `fixed_values` （数组，可选） - Array of fixed values for domain value range
- `length` （数字，可选） - Field length (max depends on datatype)
- `lowercase` （布尔值，可选） - Allow lowercase input
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `sign_exists` （布尔值，可选） - Field has sign (+/-)
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.
- `value_table` （字符串，可选） - Value table name for foreign key relationship

---

<a id="高级-function"></a>
### 高级 / Function

<a id="createfunctiongroup-高级-function"></a>
#### CreateFunctionGroup （高级 / Function)
**描述：** Create a new ABAP 函数组 in SAP 系统. Function groups serve as containers for function modules. Uses stateful session for proper lock management.

**来源：** `src/handlers/function/high/handleCreateFunctionGroup.ts`

**参数：**
- `activate` （布尔值，可选） - Activate function group after creation. Default: true. Set to false for batch operations.
- `描述` （字符串，可选） - Function group 描述. If not provided, function_group_name will be used.
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZTEST_FG_001). Must follow SAP naming conventions (start with Z or Y, max 26 chars).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LAB, $TMP for local objects)
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="createfunctionmodule-高级-function"></a>
#### CreateFunctionModule （高级 / Function)
**描述：** Create a new ABAP 函数模块 within an existing function group. Creates the function module in initial state. Use UpdateFunctionModule to set 源代码 afterwards.

**来源：** `src/handlers/function/high/handleCreateFunctionModule.ts`

**参数：**
- `描述` （字符串，可选） - Optional 描述 for the 函数模块
- `function_group_name` （字符串，必填） - Parent function group name （例如：ZTEST_FG_001)
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_TEST_FUNCTION_001). Must follow SAP naming conventions (start with Z or Y, max 30 chars).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="updatefunctiongroup-高级-function"></a>
#### UpdateFunctionGroup （高级 / Function)
**描述：** Update 元数据 (描述) of an existing ABAP 函数组. Function groups are containers for function modules and don

**来源：** `src/handlers/function/high/handleUpdateFunctionGroup.ts`

**参数：**
- `描述` （字符串，必填） - New 描述 for the function group.
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZTEST_FG_001). Must exist in the system.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="updatefunctionmodule-高级-function"></a>
#### UpdateFunctionModule （高级 / Function)
**描述：** Update 源代码 of an existing ABAP 函数模块. Locks the function module, uploads new 源代码, and unlocks. Optionally activates after update. Use this to modify existing function modules without re-creating 元数据.

**来源：** `src/handlers/function/high/handleUpdateFunctionModule.ts`

**参数：**
- `activate` （布尔值，可选） - Activate function module after source update. Default: false. Set to true to activate immediately.
- `function_group_name` （字符串，必填） - 函数组名称 containing the function module （例如：ZOK_FG_MCP01).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_TEST_FM_MCP01). Function module must already exist.
- `source_code` （字符串，必填） - Complete ABAP 函数模块 源代码. Must include FUNCTION statement with parameters and ENDFUNCTION. Example:\n\nFUNCTION Z_TEST_FM\n  IMPORTING\n    VALUE(iv_input) TYPE string\n  EXPORTING\n    VALUE(ev_output) TYPE string.\n  \n  ev_output = iv_input.\nENDFUNCTION.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable function modules.

---

<a id="高级-function-group"></a>
### 高级 / 函数组

<a id="deletefunctiongroup-高级-function-group"></a>
#### DeleteFunctionGroup （高级 / Function Group)
**描述：** Delete an ABAP 函数组 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/function_group/high/handleDeleteFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name （例如：Z_MY_FUNCTIONGROUP).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getfunctiongroup-高级-function-group"></a>
#### GetFunctionGroup （高级 / Function Group)
**描述：** Retrieve ABAP 函数组 definition. Supports reading active or inactive version.

**来源：** `src/handlers/function_group/high/handleGetFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name （例如：Z_MY_FUNCTIONGROUP).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="高级-function-module"></a>
### 高级 / 函数模块

<a id="deletefunctionmodule-高级-function-module"></a>
#### DeleteFunctionModule （高级 / Function Module)
**描述：** Delete an ABAP 函数模块 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/function_module/high/handleDeleteFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name containing the function module （例如：Z_MY_FUNCTIONGROUP).
- `function_module_name` （字符串，必填） - FunctionModule name （例如：Z_MY_FUNCTIONMODULE).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getfunctionmodule-高级-function-module"></a>
#### GetFunctionModule （高级 / Function Module)
**描述：** Retrieve ABAP 函数模块 definition. Supports reading active or inactive version.

**来源：** `src/handlers/function_module/high/handleGetFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name containing the function module （例如：Z_MY_FUNCTIONGROUP).
- `function_module_name` （字符串，必填） - FunctionModule name （例如：Z_MY_FUNCTIONMODULE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="高级-interface"></a>
### 高级 / 接口

<a id="createinterface-高级-interface"></a>
#### CreateInterface （高级 / Interface)
**描述：** Create a new ABAP 接口 in SAP 系统. Creates the interface object in initial state. Use UpdateInterface to set 源代码 afterwards.

**来源：** `src/handlers/interface/high/handleCreateInterface.ts`

**参数：**
- `描述` （字符串，可选） - Interface 描述. If not provided, interface_name will be used.
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_TEST_INTERFACE_001). Must follow SAP naming conventions (start with Z or Y).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LAB, $TMP for local objects)
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deleteinterface-高级-interface"></a>
#### DeleteInterface （高级 / Interface)
**描述：** Delete an ABAP 接口 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/interface/high/handleDeleteInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：Z_MY_INTERFACE).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getinterface-高级-interface"></a>
#### GetInterface （高级 / Interface)
**描述：** Retrieve ABAP 接口 definition. Supports reading active or inactive version.

**来源：** `src/handlers/interface/high/handleGetInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：Z_MY_INTERFACE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updateinterface-高级-interface"></a>
#### UpdateInterface （高级 / Interface)
**描述：** Update 源代码 of an existing ABAP 接口. Uses stateful session with proper lock/unlock mechanism. Lock handle and transport number are passed in URL parameters.

**来源：** `src/handlers/interface/high/handleUpdateInterface.ts`

**参数：**
- `activate` （布尔值，可选） - Activate interface after update. Default: true.
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_MY_INTERFACE). Must exist in the system.
- `source_code` （字符串，必填） - Complete ABAP 接口 源代码 with INTERFACE...ENDINTERFACE section.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="高级-元数据-extension"></a>
### 高级 / 元数据扩展

<a id="delete元数据extension-高级-元数据-extension"></a>
#### DeleteMetadataExtension （高级 / Metadata Extension)
**描述：** Delete an ABAP 元数据扩展 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/元数据_extension/high/handleDeleteMetadataExtension.ts`

**参数：**
- `元数据_extension_name` （字符串，必填） - MetadataExtension name （例如：Z_MY_METADATAEXTENSION).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="get元数据extension-高级-元数据-extension"></a>
#### GetMetadataExtension （高级 / Metadata Extension)
**描述：** Retrieve ABAP 元数据扩展 definition. Supports reading active or inactive version.

**来源：** `src/handlers/元数据_extension/high/handleGetMetadataExtension.ts`

**参数：**
- `元数据_extension_name` （字符串，必填） - MetadataExtension name （例如：Z_MY_METADATAEXTENSION).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="高级-package"></a>
### 高级 / 包

<a id="createpackage-高级-package"></a>
#### CreatePackage （高级 / Package)
**描述：** Create a new ABAP 包 in SAP 系统. Packages are containers for development objects and are essential for organizing code.

**来源：** `src/handlers/package/high/handleCreatePackage.ts`

**参数：**
- None

---

<a id="getpackage-高级-package"></a>
#### GetPackage （高级 / Package)
**描述：** Retrieve ABAP 包 元数据 (描述, super-package, etc.). Supports reading active or inactive version.

**来源：** `src/handlers/package/high/handleGetPackage.ts`

**参数：**
- `package_name` （字符串，必填） - 包名称 （例如：Z_MY_PACKAGE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="高级-program"></a>
### 高级 / 程序

<a id="createprogram-高级-program"></a>
#### CreateProgram （高级 / Program)
**描述：** Create a new ABAP 程序 (report) in SAP 系统. Creates the program object in initial state. Use UpdateProgram to set 源代码 afterwards.

**来源：** `src/handlers/program/high/handleCreateProgram.ts`

**参数：**
- `application` （字符串，可选） - Application area （例如：
- `描述` （字符串，可选） - Program 描述. If not provided, program_name will be used.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LAB, $TMP for local objects)
- `program_name` （字符串，必填） - 程序名称 （例如：Z_TEST_PROGRAM_001). Must follow SAP naming conventions (start with Z or Y).
- `program_type` （字符串，可选） - Program type: 
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deleteprogram-高级-program"></a>
#### DeleteProgram （高级 / Program)
**描述：** Delete an ABAP 程序 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/program/high/handleDeleteProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getprogram-高级-program"></a>
#### GetProgram （高级 / Program)
**描述：** Retrieve ABAP 程序 definition. Supports reading active or inactive version.

**来源：** `src/handlers/program/high/handleGetProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updateprogram-高级-program"></a>
#### UpdateProgram （高级 / Program)
**描述：** Update 源代码 of an existing ABAP 程序. Locks the program, checks new code, uploads new 源代码, and unlocks. Optionally activates after update. Use this to modify existing programs without re-creating 元数据.

**来源：** `src/handlers/program/high/handleUpdateProgram.ts`

**参数：**
- `activate` （布尔值，可选） - Activate program after source update. Default: false. Set to true to activate immediately, or use ActivateObject for batch activation.
- `program_name` （字符串，必填） - 程序名称 （例如：Z_TEST_PROGRAM_001). Program must already exist.
- `source_code` （字符串，必填） - Complete ABAP 程序 源代码.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="高级-service-binding"></a>
### 高级 / 服务绑定

<a id="createservicebinding-高级-service-binding"></a>
#### CreateServiceBinding （高级 / Service Binding)
**描述：** Create ABAP service binding via ADT Business Services endpoint. XML is generated from 高级 parameters.

**来源：** `src/handlers/service_binding/high/handleCreateServiceBinding.ts`

**参数：**
- `activate` （布尔值，可选，默认值：） - Activate service binding after create. Default: true.
- `binding_type` （字符串，可选，默认值：） - OData binding type.
- `描述` （字符串，可选） - Optional 描述. Defaults to service_binding_name when omitted.
- `package_name` （字符串，必填） - ABAP 包 name.
- `response_format` （字符串，可选，默认值：） - 
- `service_binding_name` （字符串，必填） - 服务绑定名称.
- `service_binding_version` （字符串，可选） - Service binding ADT version. Default inferred from type.
- `service_definition_name` （字符串，必填） - Referenced service definition name.
- `service_name` （字符串，可选） - Published service name. Default: service_binding_name if omitted.
- `service_version` （字符串，可选） - Published service version. Default: 0001.
- `transport_request` （字符串，可选） - Optional transport request for transport checks.

---

<a id="deleteservicebinding-高级-service-binding"></a>
#### DeleteServiceBinding （高级 / Service Binding)
**描述：** Delete ABAP service binding via ADT Business Services endpoint.

**来源：** `src/handlers/service_binding/high/handleDeleteServiceBinding.ts`

**参数：**
- `response_format` （字符串，可选，默认值：） - 
- `service_binding_name` （字符串，必填） - 服务绑定名称 to delete.
- `transport_request` （字符串，可选） - Optional transport request for deletion transport flow.

---

<a id="getservicebinding-高级-service-binding"></a>
#### GetServiceBinding （高级 / Service Binding)
**描述：** Retrieve ABAP service binding source/元数据 by name via ADT Business Services endpoint.

**来源：** `src/handlers/service_binding/high/handleGetServiceBinding.ts`

**参数：**
- `response_format` （字符串，可选，默认值：） - Preferred response format. 
- `service_binding_name` （字符串，必填） - 服务绑定名称 (for example: ZUI_MY_BINDING). Case-insensitive.

---

<a id="listservicebindingtypes-高级-service-binding"></a>
#### ListServiceBindingTypes （高级 / Service Binding)
**描述：** List available service binding types (for example ODataV2/ODataV4) from ADT Business Services endpoint.

**来源：** `src/handlers/service_binding/high/handleListServiceBindingTypes.ts`

**参数：**
- `response_format` （字符串，可选，默认值：） - 

---

<a id="updateservicebinding-高级-service-binding"></a>
#### UpdateServiceBinding （高级 / Service Binding)
**描述：** Update publication state for ABAP service binding via AdtServiceBinding workflow.

**来源：** `src/handlers/service_binding/high/handleUpdateServiceBinding.ts`

**参数：**
- `desired_publication_state` （字符串，必填） - Target publication state.
- `response_format` （字符串，可选，默认值：） - 
- `service_binding_name` （字符串，必填） - 服务绑定名称 to update.
- `service_name` （字符串，必填） - Published service name.
- `service_type` (string, required (default: ODataV4)) - OData service type for publish/unpublish action routing.
- `service_version` （字符串，可选） - Published service version. Optional.

---

<a id="validateservicebinding-高级-service-binding"></a>
#### ValidateServiceBinding （高级 / Service Binding)
**描述：** Validate service binding parameters (name, service definition, package, version) via ADT validation endpoint.

**来源：** `src/handlers/service_binding/high/handleValidateServiceBinding.ts`

**参数：**
- `描述` （字符串，可选） - Optional 描述 used during validation.
- `package_name` （字符串，可选） - ABAP 包 for the binding.
- `service_binding_name` （字符串，必填） - 服务绑定名称 to validate.
- `service_binding_version` （字符串，可选） - Service binding version (for example: 1.0).
- `service_definition_name` （字符串，必填） - Service definition linked to binding.

---

<a id="高级-service-definition"></a>
### 高级 / 服务定义

<a id="createservicedefinition-高级-service-definition"></a>
#### CreateServiceDefinition （高级 / Service Definition)
**描述：** Create a new ABAP service definition for OData services. Service definitions define the structure and behavior of OData services. Uses stateful session for proper lock management.

**来源：** `src/handlers/service_definition/high/handleCreateServiceDefinition.ts`

**参数：**
- `activate` （布尔值，可选） - Activate service definition after creation. Default: true.
- `描述` （字符串，可选） - Service definition 描述. If not provided, service_definition_name will be used.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `service_definition_name` （字符串，必填） - 服务定义名称 （例如：ZSD_MY_SERVICE). Must follow SAP naming conventions (start with Z or Y).
- `source_code` （字符串，可选） - Service definition 源代码 （可选）. If not provided, a minimal template will be created.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deleteservicedefinition-高级-service-definition"></a>
#### DeleteServiceDefinition （高级 / Service Definition)
**描述：** Delete an ABAP service definition from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/service_definition/high/handleDeleteServiceDefinition.ts`

**参数：**
- `service_definition_name` （字符串，必填） - ServiceDefinition name （例如：Z_MY_SERVICEDEFINITION).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getservicedefinition-高级-service-definition"></a>
#### GetServiceDefinition （高级 / Service Definition)
**描述：** Retrieve ABAP service definition definition. Supports reading active or inactive version.

**来源：** `src/handlers/service_definition/high/handleGetServiceDefinition.ts`

**参数：**
- `service_definition_name` （字符串，必填） - ServiceDefinition name （例如：Z_MY_SERVICEDEFINITION).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updateservicedefinition-高级-service-definition"></a>
#### UpdateServiceDefinition （高级 / Service Definition)
**描述：** Update 源代码 of an existing ABAP service definition. Uses stateful session with proper lock/unlock mechanism.

**来源：** `src/handlers/service_definition/high/handleUpdateServiceDefinition.ts`

**参数：**
- `activate` （布尔值，可选） - Activate service definition after update. Default: true.
- `service_definition_name` （字符串，必填） - 服务定义名称 （例如：ZSD_MY_SERVICE). Must exist in the system.
- `source_code` （字符串，必填） - Complete service definition 源代码.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="高级-structure"></a>
### 高级 / 结构体

<a id="createstructure-高级-structure"></a>
#### CreateStructure （高级 / Structure)
**描述：** Create a new ABAP 结构体 in SAP 系统 with fields and type references. Includes create, activate, and verify steps.

**来源：** `src/handlers/structure/high/handleCreateStructure.ts`

**参数：**
- `activate` （布尔值，可选） - Activate structure after creation. Default: true. Set to false for batch operations (activate multiple objects later).
- `描述` （字符串，可选） - Structure 描述. If not provided, structure_name will be used.
- `fields` (array, required (default: 0)) - Array of structure fields
- `includes` （数组，可选） - Include other structures in this 结构体
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `structure_name` （字符串，必填） - 结构体名称 （例如：ZZ_S_TEST_001). Must follow SAP naming conventions.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletestructure-高级-structure"></a>
#### DeleteStructure （高级 / Structure)
**描述：** Delete an ABAP 结构体 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/structure/high/handleDeleteStructure.ts`

**参数：**
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_STRUCTURE).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getstructure-高级-structure"></a>
#### GetStructure （高级 / Structure)
**描述：** Retrieve ABAP 结构体 definition. Supports reading active or inactive version.

**来源：** `src/handlers/structure/high/handleGetStructure.ts`

**参数：**
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_STRUCTURE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updatestructure-高级-structure"></a>
#### UpdateStructure （高级 / Structure)
**描述：** Update DDL 源代码 of an existing ABAP 结构体. Locks the structure, uploads new DDL source, and unlocks. Optionally activates after update. Use this to modify existing structures without re-creating 元数据.

**来源：** `src/handlers/structure/high/handleUpdateStructure.ts`

**参数：**
- `activate` （布尔值，可选） - Activate structure after source update. Default: true.
- `ddl_code` （字符串，必填） - Complete DDL 源代码 for structure. Example: 
- `structure_name` （字符串，必填） - 结构体名称 （例如：ZZ_S_TEST_001). Structure must already exist.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="高级-system"></a>
### 高级 / System

<a id="getpackagetree-高级-system"></a>
#### GetPackageTree （高级 / System)
**描述：** [high级】 Retrieve complete package tree structure including subpackages and objects. Returns hierarchical tree with 对象名称s, types, and 描述s.

**来源：** `src/handlers/system/high/handleGetPackageTree.ts`

**参数：**
- `debug` （布尔值，可选，默认值：） - Include diagnostic 元数据 in response (counts, types, hierarchy info). Default: false
- `include_描述s` （布尔值，可选，默认值：） - Include object 描述s in response. Default: true
- `include_subpackages` （布尔值，可选，默认值：） - Include subpackages recursively in the tree. If false, subpackages are shown as first-level objects but not recursively expanded. Default: true
- `max_depth` (integer, optional (default: 5)) - Maximum depth for recursive package traversal. Default: 5
- `package_name` （字符串，必填） - 包名称 （例如：

---

<a id="高级-table"></a>
### 高级 / 表

<a id="createtable-高级-table"></a>
#### CreateTable （高级 / Table)
**描述：** Create a new ABAP 表 via the ADT API. Creates the table object in initial state. Use UpdateTable to set DDL code afterwards.

**来源：** `src/handlers/table/high/handleCreateTable.ts`

**参数：**
- `描述` （字符串，可选） - Table 描述 for validation and creation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects)
- `table_name` （字符串，必填） - 表名称 （例如：ZZ_TEST_TABLE_001). Must follow SAP naming conventions.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletetable-高级-table"></a>
#### DeleteTable （高级 / Table)
**描述：** Delete an ABAP 表 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/table/high/handleDeleteTable.ts`

**参数：**
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_TABLE).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="gettable-高级-table"></a>
#### GetTable （高级 / Table)
**描述：** Retrieve ABAP 表 definition. Supports reading active or inactive version.

**来源：** `src/handlers/table/high/handleGetTable.ts`

**参数：**
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_TABLE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="updatetable-高级-table"></a>
#### UpdateTable （高级 / Table)
**描述：** Update DDL 源代码 of an existing ABAP 表. Locks the table, uploads new DDL source, and unlocks. Optionally activates after update. Use this to modify existing tables without re-creating 元数据.

**来源：** `src/handlers/table/high/handleUpdateTable.ts`

**参数：**
- `activate` （布尔值，可选） - Activate table after source update. Default: true.
- `ddl_code` （字符串，必填） - Complete DDL 源代码 for table. Example: 
- `table_name` （字符串，必填） - 表名称 （例如：ZZ_TEST_TABLE_001). Table must already exist.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="高级-transport"></a>
### 高级 / 传输请求

<a id="createtransport-高级-transport"></a>
#### CreateTransport （高级 / Transport)
**描述：** Create a new ABAP transport request in SAP 系统 for development objects.

**来源：** `src/handlers/transport/high/handleCreateTransport.ts`

**参数：**
- `描述` （字符串，必填） - 传输请求 描述 (mandatory)
- `owner` （字符串，可选） - Transport owner (optional, defaults to current user)
- `target_system` （字符串，可选） - Target system for transport (optional, 例如, 
- `transport_type` （字符串，可选，默认值：） - Transport type: 

---

<a id="高级-unit-test"></a>
### 高级 / Unit Test

<a id="createcdsunittest-高级-unit-test"></a>
#### CreateCdsUnitTest （高级 / Unit Test)
**描述：** Create a CDS unit test class with CDS validation. Creates the test class in initial state.

**来源：** `src/handlers/unit_test/high/handleCreateCdsUnitTest.ts`

**参数：**
- `cds_view_name` （字符串，必填） - CDS view name to validate for unit test doubles.
- `class_name` （字符串，必填） - Global test class name （例如：ZCL_CDS_TEST).
- `描述` （字符串，可选） - Optional 描述 for the global test class.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_TEST_PKG_01, $TMP).
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).

---

<a id="createunittest-高级-unit-test"></a>
#### CreateUnitTest （高级 / Unit Test)
**描述：** Start an ABAP Unit test run for provided class test definitions. Returns run_id for status/result queries.

**来源：** `src/handlers/unit_test/high/handleCreateUnitTest.ts`

**参数：**
- `context` （字符串，可选） - Optional context string shown in SAP tools.
- `duration` （对象，可选） - 
- `risk_level` （对象，可选） - 
- `scope` （对象，可选） - 
- `tests` (array, required) - List of container/test class pairs to execute.
- `title` （字符串，可选） - Optional title for the ABAP Unit run.

---

<a id="deletecdsunittest-高级-unit-test"></a>
#### DeleteCdsUnitTest （高级 / Unit Test)
**描述：** Delete a CDS unit test class (global class).

**来源：** `src/handlers/unit_test/high/handleDeleteCdsUnitTest.ts`

**参数：**
- `class_name` （字符串，必填） - Global test class name （例如：ZCL_CDS_TEST).
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).

---

<a id="deleteunittest-高级-unit-test"></a>
#### DeleteUnitTest （高级 / Unit Test)
**描述：** Delete an ABAP Unit test run. Note: ADT does not support deleting unit test runs and will return an error.

**来源：** `src/handlers/unit_test/high/handleDeleteUnitTest.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by CreateUnitTest/RunUnitTest.

---

<a id="getcdsunittest-高级-unit-test"></a>
#### GetCdsUnitTest （高级 / Unit Test)
**描述：** Retrieve CDS unit test run status and result for a previously started run_id.

**来源：** `src/handlers/unit_test/high/handleGetCdsUnitTest.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by unit test run.

---

<a id="getcdsunittestresult-高级-unit-test"></a>
#### GetCdsUnitTestResult （高级 / Unit Test)
**描述：** Retrieve CDS unit test run result for a run_id.

**来源：** `src/handlers/unit_test/high/handleGetCdsUnitTestResult.ts`

**参数：**
- `format` （字符串，可选） - Result format: abapunit or junit.
- `run_id` （字符串，必填） - Run identifier returned by unit test run.
- `with_navigation_uris` （布尔值，可选，默认值：） - Include navigation URIs in result if supported.

---

<a id="getcdsunitteststatus-高级-unit-test"></a>
#### GetCdsUnitTestStatus （高级 / Unit Test)
**描述：** Retrieve CDS unit test run status for a run_id.

**来源：** `src/handlers/unit_test/high/handleGetCdsUnitTestStatus.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by unit test run.
- `with_long_polling` （布尔值，可选，默认值：） - Enable long polling while waiting for status.

---

<a id="getunittest-高级-unit-test"></a>
#### GetUnitTest （高级 / Unit Test)
**描述：** Retrieve ABAP Unit test run status and result for a previously started run_id.

**来源：** `src/handlers/unit_test/high/handleGetUnitTest.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by RunUnitTest.

---

<a id="getunittestresult-高级-unit-test"></a>
#### GetUnitTestResult （高级 / Unit Test)
**描述：** Retrieve ABAP Unit test run result for a run_id.

**来源：** `src/handlers/unit_test/high/handleGetUnitTestResult.ts`

**参数：**
- `format` （字符串，可选） - Result format: abapunit or junit.
- `run_id` （字符串，必填） - Run identifier returned by unit test run.
- `with_navigation_uris` （布尔值，可选，默认值：） - Include navigation URIs in result if supported.

---

<a id="getunitteststatus-高级-unit-test"></a>
#### GetUnitTestStatus （高级 / Unit Test)
**描述：** Retrieve ABAP Unit test run status for a run_id.

**来源：** `src/handlers/unit_test/high/handleGetUnitTestStatus.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by unit test run.
- `with_long_polling` （布尔值，可选，默认值：） - Enable long polling while waiting for status.

---

<a id="rununittest-高级-unit-test"></a>
#### RunUnitTest （高级 / Unit Test)
**描述：** Start an ABAP Unit test run for provided class test definitions. Returns run_id for status/result queries.

**来源：** `src/handlers/unit_test/high/handleRunUnitTest.ts`

**参数：**
- `context` （字符串，可选） - Optional context string shown in SAP tools.
- `duration` （对象，可选） - 
- `risk_level` （对象，可选） - 
- `scope` （对象，可选） - 
- `tests` (array, required) - List of container/test class pairs to execute.
- `title` （字符串，可选） - Optional title for the ABAP Unit run.

---

<a id="updatecdsunittest-高级-unit-test"></a>
#### UpdateCdsUnitTest （高级 / Unit Test)
**描述：** Update a CDS unit test class local test class 源代码.

**来源：** `src/handlers/unit_test/high/handleUpdateCdsUnitTest.ts`

**参数：**
- `class_name` （字符串，必填） - Global test class name （例如：ZCL_CDS_TEST).
- `test_class_source` （字符串，必填） - Updated local test class ABAP 源代码.
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).

---

<a id="updateunittest-高级-unit-test"></a>
#### UpdateUnitTest （高级 / Unit Test)
**描述：** Update an ABAP Unit test run. Note: ADT does not support updating unit test runs and will return an error.

**来源：** `src/handlers/unit_test/high/handleUpdateUnitTest.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by CreateUnitTest/RunUnitTest.

---

<a id="高级-view"></a>
### 高级 / 视图

<a id="createview-高级-view"></a>
#### CreateView （高级 / View)
**描述：** Create CDS View or Classic View in SAP. Creates the view object in initial state. Use UpdateView to set DDL 源代码 afterwards.

**来源：** `src/handlers/view/high/handleCreateView.ts`

**参数：**
- `描述` （字符串，可选） - Optional 描述 (defaults to view_name).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LAB, $TMP for local objects)
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).
- `view_name` （字符串，必填） - 视图名称 （例如：ZOK_R_TEST_0002, Z_I_MY_VIEW).

---

<a id="deleteview-高级-view"></a>
#### DeleteView （高级 / View)
**描述：** Delete an ABAP 视图 from the SAP 系统. Includes deletion check before actual deletion. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/view/high/handleDeleteView.ts`

**参数：**
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_VIEW).

---

<a id="getview-高级-view"></a>
#### GetView （高级 / View)
**描述：** Retrieve ABAP 视图 definition. Supports reading active or inactive version.

**来源：** `src/handlers/view/high/handleGetView.ts`

**参数：**
- `version` （字符串，可选，默认值：） - 要读取的版本: 
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_VIEW).

---

<a id="updateview-高级-view"></a>
#### UpdateView （高级 / View)
**描述：** Update DDL 源代码 of an existing CDS View or Classic View. Locks the view, checks new code, uploads new DDL source, unlocks, and optionally activates.

**来源：** `src/handlers/view/high/handleUpdateView.ts`

**参数：**
- `activate` （布尔值，可选） - Activate after update. Default: false.
- `ddl_source` （字符串，必填） - Complete DDL 源代码.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.
- `view_name` （字符串，必填） - 视图名称 （例如：ZOK_R_TEST_0002).

---

*Last updated: 2026-03-14*
