# 只读工具 - MCP ABAP ADT 服务器

Generated from code in `src/handlers/**` (not from docs).

- 级别：只读
- 工具总数：52

## 导航

- [只读 Group](#只读-group)
  - [行为定义](#只读-behavior-definition)
    - [ReadBehaviorDefinition](#readbehaviordefinition-只读-behavior-definition)
  - [行为实现](#只读-behavior-implementation)
    - [ReadBehaviorImplementation](#readbehaviorimplementation-只读-behavior-implementation)
  - [Class](#只读-class)
    - [ReadClass](#readclass-只读-class)
  - [Data Element](#只读-data-element)
    - [ReadDataElement](#readdataelement-只读-data-element)
  - [Domain](#只读-domain)
    - [ReadDomain](#readdomain-只读-domain)
  - [Enhancement](#只读-enhancement)
    - [GetEnhancementImpl](#getenhancementimpl-只读-enhancement)
    - [GetEnhancements](#getenhancements-只读-enhancement)
    - [GetEnhancementSpot](#getenhancementspot-只读-enhancement)
  - [Function Group](#只读-function-group)
    - [ReadFunctionGroup](#readfunctiongroup-只读-function-group)
  - [Function Module](#只读-function-module)
    - [ReadFunctionModule](#readfunctionmodule-只读-function-module)
  - [Include](#只读-include)
    - [GetInclude](#getinclude-只读-include)
    - [GetIncludesList](#getincludeslist-只读-include)
  - [Interface](#只读-interface)
    - [ReadInterface](#readinterface-只读-interface)
  - [Metadata Extension](#只读-元数据-extension)
    - [ReadMetadataExtension](#read元数据extension-只读-元数据-extension)
  - [Package](#只读-package)
    - [GetPackageContents](#getpackagecontents-只读-package)
    - [ReadPackage](#readpackage-只读-package)
  - [Program](#只读-program)
    - [GetProgFullCode](#getprogfullcode-只读-program)
    - [ReadProgram](#readprogram-只读-program)
  - [Search](#只读-search)
    - [GetObjectsByType](#getobjectsbytype-只读-search)
    - [GetObjectsList](#getobjectslist-只读-search)
    - [SearchObject](#searchobject-只读-search)
  - [Service Binding](#只读-service-binding)
    - [ReadServiceBinding](#readservicebinding-只读-service-binding)
  - [Service Definition](#只读-service-definition)
    - [ReadServiceDefinition](#readservicedefinition-只读-service-definition)
  - [Structure](#只读-structure)
    - [ReadStructure](#readstructure-只读-structure)
  - [System](#只读-system)
    - [DescribeByList](#describebylist-只读-system)
    - [GetAbapAST](#getabapast-只读-system)
    - [GetAbapSemanticAnalysis](#getabapsemanticanalysis-只读-system)
    - [GetAbapSystemSymbols](#getabapsystemsymbols-只读-system)
    - [GetAdtTypes](#getadttypes-只读-system)
    - [GetInactiveObjects](#getinactiveobjects-只读-system)
    - [GetObjectInfo](#getobjectinfo-只读-system)
    - [GetObjectNodeFromCache](#getobjectnodefromcache-只读-system)
    - [GetObjectStructure](#getobjectstructure-只读-system)
    - [GetSession](#getsession-只读-system)
    - [GetSqlQuery](#getsqlquery-只读-system)
    - [GetTransaction](#gettransaction-只读-system)
    - [GetTypeInfo](#gettypeinfo-只读-system)
    - [GetWhereUsed](#getwhereused-只读-system)
    - [RuntimeAnalyzeProfilerTrace](#runtimeanalyzeprofilertrace-只读-system)
    - [RuntimeCreateProfilerTraceParameters](#runtimecreateprofilertraceparameters-只读-system)
    - [RuntimeGetDumpById](#runtimegetdumpbyid-只读-system)
    - [RuntimeGetProfilerTraceData](#runtimegetprofilertracedata-只读-system)
    - [RuntimeListDumps](#runtimelistdumps-只读-system)
    - [RuntimeListProfilerTraceFiles](#runtimelistprofilertracefiles-只读-system)
    - [RuntimeRunClassWithProfiling](#runtimerunclasswithprofiling-只读-system)
    - [RuntimeRunProgramWithProfiling](#runtimerunprogramwithprofiling-只读-system)
  - [Table](#只读-table)
    - [GetTableContents](#gettablecontents-只读-table)
    - [ReadTable](#readtable-只读-table)
  - [Transport](#只读-transport)
    - [GetTransport](#gettransport-只读-transport)
    - [ListTransports](#listtransports-只读-transport)
  - [View](#只读-view)
    - [ReadView](#readview-只读-view)

---

<a id="只读-group"></a>
### 只读组

<a id="只读-behavior-definition"></a>
### 只读 / 行为定义

<a id="readbehaviordefinition-只读-behavior-definition"></a>
#### ReadBehaviorDefinition （只读 / 行为定义)
**描述：** 【只读】 Read ABAP 行为定义 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/behavior_definition/只读/handleReadBehaviorDefinition.ts`

**参数：**
- `behavior_definition_name` （字符串，必填） - 行为定义名称 （例如：Z_MY_BDEF).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-behavior-implementation"></a>
### 只读 / 行为实现

<a id="readbehaviorimplementation-只读-behavior-implementation"></a>
#### ReadBehaviorImplementation （只读 / 行为实现)
**描述：** 【只读】 Read ABAP 行为实现 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/behavior_implementation/只读/handleReadBehaviorImplementation.ts`

**参数：**
- `behavior_implementation_name` （字符串，必填） - 行为实现名称 （例如：ZBP_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-class"></a>
### 只读 / 类

<a id="readclass-只读-class"></a>
#### ReadClass （只读 / Class)
**描述：** 【只读】 Read ABAP 类 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/class/只读/handleReadClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-data-element"></a>
### 只读 / 数据元素

<a id="readdataelement-只读-data-element"></a>
#### ReadDataElement （只读 / Data Element)
**描述：** 【只读】 Read ABAP 数据元素 定义和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/data_element/只读/handleReadDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - 数据元素名称 （例如：Z_MY_DATA_ELEMENT).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-domain"></a>
### 只读 / 域

<a id="readdomain-只读-domain"></a>
#### ReadDomain （只读 / Domain)
**描述：** 【只读】 Read ABAP 域 定义和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/domain/只读/handleReadDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_DOMAIN).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-enhancement"></a>
### 只读 / 增强

<a id="getenhancementimpl-只读-enhancement"></a>
#### GetEnhancementImpl （只读 / Enhancement)
**描述：** 【只读】 Retrieve 源代码 of a specific enhancement implementation by its name and enhancement spot.

**来源：** `src/handlers/enhancement/只读/handleGetEnhancementImpl.ts`

**参数：**
- `enhancement_name` （字符串，必填） - 【只读】 Name of the enhancement implementation
- `enhancement_spot` （字符串，必填） - Name of the enhancement spot

---

<a id="getenhancements-只读-enhancement"></a>
#### GetEnhancements （只读 / Enhancement)
**描述：** 【只读】 Retrieve a list of enhancements for a given ABAP object.

**来源：** `src/handlers/enhancement/只读/handleGetEnhancements.ts`

**参数：**
- `object_name` （字符串，必填） - Name of the ABAP object
- `object_type（对象类型）` （字符串，必填） - 【只读】 Type of the ABAP object

---

<a id="getenhancementspot-只读-enhancement"></a>
#### GetEnhancementSpot （只读 / Enhancement)
**描述：** 【只读】 Retrieve 元数据 and list of implementations for a specific enhancement spot.

**来源：** `src/handlers/enhancement/只读/handleGetEnhancementSpot.ts`

**参数：**
- `enhancement_spot` （字符串，必填） - Name of the enhancement spot

---

<a id="只读-function-group"></a>
### 只读 / 函数组

<a id="readfunctiongroup-只读-function-group"></a>
#### ReadFunctionGroup （只读 / Function Group)
**描述：** 【只读】 Read ABAP 函数组 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/function_group/只读/handleReadFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：Z_MY_FG).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-function-module"></a>
### 只读 / 函数模块

<a id="readfunctionmodule-只读-function-module"></a>
#### ReadFunctionModule （只读 / Function Module)
**描述：** 【只读】 Read ABAP 函数模块 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/function_module/只读/handleReadFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 containing the function module （例如：Z_MY_FG).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_MY_FM).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-include"></a>
### 只读 / 包含

<a id="getinclude-只读-include"></a>
#### GetInclude （只读 / Include)
**描述：** 【只读】 Retrieve 源代码 of a specific ABAP include file.

**来源：** `src/handlers/include/只读/handleGetInclude.ts`

**参数：**
- None

---

<a id="getincludeslist-只读-include"></a>
#### GetIncludesList （只读 / Include)
**描述：** 【只读】 Recursively discover and list ALL include files within an ABAP 程序 or include.

**来源：** `src/handlers/include/只读/handleGetIncludesList.ts`

**参数：**
- `detailed` （布尔值，可选，默认值：） - 【只读】 If true, returns structured JSON with 元数据 and raw XML.
- `object_name` （字符串，必填） - Name of the ABAP 程序 or 包含
- `object_type（对象类型）` （字符串，必填） - 【只读】 ADT 对象类型 (例如 PROG/P, PROG/I, FUGR, CLAS/OC)
- `timeout` （数字，可选） - 【只读】 Timeout in ms for each ADT request.

---

<a id="只读-interface"></a>
### 只读 / 接口

<a id="readinterface-只读-interface"></a>
#### ReadInterface （只读 / Interface)
**描述：** 【只读】 Read ABAP 接口 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/interface/只读/handleReadInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_MY_INTERFACE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-元数据-extension"></a>
### 只读 / 元数据扩展

<a id="read元数据extension-只读-元数据-extension"></a>
#### ReadMetadataExtension （只读 / Metadata Extension)
**描述：** 【只读】 Read ABAP 元数据扩展 (DDLX) 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/元数据_extension/只读/handleReadMetadataExtension.ts`

**参数：**
- `元数据_extension_name` （字符串，必填） - 元数据扩展名称 （例如：Z_MY_DDLX).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-package"></a>
### 只读 / 包

<a id="getpackagecontents-只读-package"></a>
#### GetPackageContents （只读 / Package)
**描述：** 【只读】 Retrieve objects inside an ABAP 包 as a flat list. Supports recursive traversal of subpackages.

**来源：** `src/handlers/package/只读/handleGetPackageContents.ts`

**参数：**
- None

---

<a id="readpackage-只读-package"></a>
#### ReadPackage （只读 / Package)
**描述：** 【只读】 Read ABAP 包 定义和元数据 (super-package, responsible, 描述, etc.).

**来源：** `src/handlers/package/只读/handleReadPackage.ts`

**参数：**
- `package_name` （字符串，必填） - 包名称 （例如：Z_MY_PACKAGE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-program"></a>
### 只读 / 程序

<a id="getprogfullcode-只读-program"></a>
#### GetProgFullCode （只读 / Program)
**描述：** 【只读】 Returns the full code for a program or function group, including all includes, in tree traversal order.

**来源：** `src/handlers/program/只读/handleGetProgFullCode.ts`

**参数：**
- `name` （字符串，必填） - 【只读】 Technical name of the program or function group （例如：
- `type` （字符串，必填） - 【只读】 

---

<a id="readprogram-只读-program"></a>
#### ReadProgram （只读 / Program)
**描述：** 【只读】 Read ABAP 程序 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/program/只读/handleReadProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-search"></a>
### 只读 / Search

<a id="getobjectsbytype-只读-search"></a>
#### GetObjectsByType （只读 / Search)
**描述：** 【只读】 Retrieves all ABAP objects of a specific type under a given node.

**来源：** `src/handlers/search/只读/handleGetObjectsByType.ts`

**参数：**
- `format` （字符串，可选） - 【只读】 Output format: 
- `node_id` （字符串，必填） - 【只读】 Node ID
- `parent_name` （字符串，必填） - 【只读】 Parent 对象名称
- `parent_tech_name` （字符串，必填） - 【只读】 Parent technical name
- `parent_type` （字符串，必填） - 【只读】 Parent 对象类型
- `with_short_描述s` （布尔值，可选） - 【只读】 Include short 描述s

---

<a id="getobjectslist-只读-search"></a>
#### GetObjectsList （只读 / Search)
**描述：** 【只读】 Recursively retrieves all valid ABAP repository objects for a given parent (program, function group, etc.) including nested includes.

**来源：** `src/handlers/search/只读/handleGetObjectsList.ts`

**参数：**
- `parent_name` （字符串，必填） - 【只读】 Parent 对象名称
- `parent_tech_name` （字符串，必填） - 【只读】 Parent technical name
- `parent_type` （字符串，必填） - 【只读】 Parent 对象类型 (例如 PROG/P, FUGR)
- `with_short_描述s` （布尔值，可选，默认值：）) - 【只读】 Include short 描述s (default: true)

---

<a id="searchobject-只读-search"></a>
#### SearchObject （只读 / Search)
**描述：** 【只读】 Search for ABAP objects by name pattern. Parameters: object_name (with or without mask), object_type（对象类型） （可选）, maxResults （可选）. If object_type（对象类型） is specified, results are filtered by type.

**来源：** `src/handlers/search/只读/handleSearchObject.ts`

**参数：**
- `maxResults` （数字，可选，默认值：） - 【只读】 Maximum number of results to return
- `object_name` （字符串，必填） - 【只读】 对象名称 or mask (例如 
- `object_type（对象类型）` （字符串，可选） - 【只读】 Optional ABAP 对象类型 (例如 

---

<a id="只读-service-binding"></a>
### 只读 / 服务绑定

<a id="readservicebinding-只读-service-binding"></a>
#### ReadServiceBinding （只读 / Service Binding)
**描述：** 【只读】 Read ABAP service binding source/payload and 元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/service_binding/只读/handleReadServiceBinding.ts`

**参数：**
- `service_binding_name` （字符串，必填） - 服务绑定名称 （例如：ZUI_MY_BINDING).

---

<a id="只读-service-definition"></a>
### 只读 / 服务定义

<a id="readservicedefinition-只读-service-definition"></a>
#### ReadServiceDefinition （只读 / Service Definition)
**描述：** 【只读】 Read ABAP service definition 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/service_definition/只读/handleReadServiceDefinition.ts`

**参数：**
- `service_definition_name` （字符串，必填） - 服务定义名称 （例如：Z_MY_SRVD).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-structure"></a>
### 只读 / 结构体

<a id="readstructure-只读-structure"></a>
#### ReadStructure （只读 / Structure)
**描述：** 【只读】 Read ABAP 结构体 定义和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/structure/只读/handleReadStructure.ts`

**参数：**
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_STRUCTURE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-system"></a>
### 只读 / System

<a id="describebylist-只读-system"></a>
#### DescribeByList （只读 / System)
**描述：** 【只读】 Batch 描述 for a list of ABAP objects. Input: objects: Array<{ name: string, type?: string }>. Each object may be of type: PROG/P, FUGR, PROG/I, CLAS/OC, FUGR/FC, INTF/OI, TABLE, STRUCTURE, etc.

**来源：** `src/handlers/system/只读/handleDescribeByList.ts`

**参数：**
- `objects` (array, required) - 【只读】 对象名称 (required, must be valid ABAP 对象名称 or mask)

---

<a id="getabapast-只读-system"></a>
#### GetAbapAST （只读 / System)
**描述：** 【只读】 Parse ABAP code and return AST (Abstract Syntax Tree) in JSON format.

**来源：** `src/handlers/system/只读/handleGetAbapAST.ts`

**参数：**
- `code` （字符串，必填） - ABAP 源代码 to parse
- `filePath` （字符串，可选） - Optional file path to write the result to

---

<a id="getabapsemanticanalysis-只读-system"></a>
#### GetAbapSemanticAnalysis （只读 / System)
**描述：** 【只读】 对 ABAP 代码进行语义分析 and return symbols, types, scopes, and dependencies.

**来源：** `src/handlers/system/只读/handleGetAbapSemanticAnalysis.ts`

**参数：**
- `code` （字符串，必填） - ABAP 源代码 to analyze
- `filePath` （字符串，可选） - Optional file path to write the result to

---

<a id="getabapsystemsymbols-只读-system"></a>
#### GetAbapSystemSymbols （只读 / System)
**描述：** 【只读】 Resolve ABAP symbols from semantic analysis with SAP 系统 information including types, scopes, 描述s, and packages.

**来源：** `src/handlers/system/只读/handleGetAbapSystemSymbols.ts`

**参数：**
- `code` （字符串，必填） - ABAP 源代码 to analyze and resolve symbols for
- `filePath` （字符串，可选） - Optional file path to write the result to

---

<a id="getadttypes-只读-system"></a>
#### GetAdtTypes （只读 / System)
**描述：** 【只读】 Retrieve all valid ADT 对象类型s.

**来源：** `src/handlers/system/只读/handleGetAllTypes.ts`

**参数：**
- `validate_type` （字符串，可选） - Type name to validate （可选）

---

<a id="getinactiveobjects-只读-system"></a>
#### GetInactiveObjects （只读 / System)
**描述：** 【只读】 Get a list of inactive ABAP objects (objects that have been modified but not activated).

**来源：** `src/handlers/system/只读/handleGetInactiveObjects.ts`

**参数：**
- None

---

<a id="getobjectinfo-只读-system"></a>
#### GetObjectInfo （只读 / System)
**描述：** 【只读】 Return ABAP object tree: root, group nodes, and terminal leaves up to maxDepth. Enrich each node via SearchObject if enrich=true. Group nodes are included for hierarchy. Each node has node_type: root, point, end.

**来源：** `src/handlers/system/只读/handleGetObjectInfo.ts`

**参数：**
- `enrich` （布尔值，可选，默认值：） - 【只读】 Whether to add 描述 and package via SearchObject (default true)
- `maxDepth` (integer, optional (default: 1)) - 【只读】 Maximum tree depth (default depends on type)
- `parent_name` （字符串，必填） - 【只读】 Parent 对象名称
- `parent_type` （字符串，必填） - 【只读】 Parent 对象类型 (例如 DEVC/K, CLAS/OC, PROG/P)

---

<a id="getobjectnodefromcache-只读-system"></a>
#### GetObjectNodeFromCache （只读 / System)
**描述：** 【只读】 Returns a node from the in-memory objects list cache by OBJECT_TYPE, OBJECT_NAME, TECH_NAME, and expands OBJECT_URI if present.

**来源：** `src/handlers/system/只读/handleGetObjectNodeFromCache.ts`

**参数：**
- `object_name` （字符串，必填） - 【只读】 对象名称
- `object_type（对象类型）` （字符串，必填） - 【只读】 对象类型
- `tech_name` （字符串，必填） - 【只读】 Technical name

---

<a id="getobjectstructure-只读-system"></a>
#### GetObjectStructure （只读 / System)
**描述：** 【只读】 Retrieve ADT object structure as a compact JSON tree.

**来源：** `src/handlers/system/只读/handleGetObjectStructure.ts`

**参数：**
- `objectname` （字符串，必填） - ADT 对象名称 (例如 /CBY/ACQ_DDL)
- `objecttype` （字符串，必填） - ADT 对象类型 (例如 DDLS/DF)

---

<a id="getsession-只读-system"></a>
#### GetSession （只读 / System)
**描述：** 【只读】 获取新的会话 ID 和当前会话状态 (cookies, CSRF token) for reuse across multiple ADT operations. Use this to maintain the same session and lock handle across multiple requests.

**来源：** `src/handlers/system/只读/handleGetSession.ts`

**参数：**
- `force_new` （布尔值，可选） - Force creation of a new session even if one exists. Default: false

---

<a id="getsqlquery-只读-system"></a>
#### GetSqlQuery （只读 / System)
**描述：** 【只读】 Execute freestyle SQL queries via SAP ADT Data Preview API.

**来源：** `src/handlers/system/只读/handleGetSqlQuery.ts`

**参数：**
- `row_number` （数字，可选，默认值：） - 【只读】 Maximum number of rows to return
- `sql_query` （字符串，必填） - SQL query to execute

---

<a id="gettransaction-只读-system"></a>
#### GetTransaction （只读 / System)
**描述：** 【只读】 Retrieve ABAP transaction details.

**来源：** `src/handlers/system/只读/handleGetTransaction.ts`

**参数：**
- `transaction_name` （字符串，必填） - Name of the ABAP transaction

---

<a id="gettypeinfo-只读-system"></a>
#### GetTypeInfo （只读 / System)
**描述：** 【只读】 Retrieve ABAP type information.

**来源：** `src/handlers/system/只读/handleGetTypeInfo.ts`

**参数：**
- `include_structure_fallback` （布尔值，可选，默认值：） - When true (default), tries DDIC structure lookup only if type lookup returns 404/empty.
- `type_name` （字符串，必填） - Name of the ABAP type

---

<a id="getwhereused-只读-system"></a>
#### GetWhereUsed （只读 / System)
**描述：** 【只读】 Retrieve where-used references for ABAP objects via ADT usageReferences. Returns parsed list of referencing objects with their types and packages.

**来源：** `src/handlers/system/只读/handleGetWhereUsed.ts`

**参数：**
- `enable_all_types` （布尔值，可选，默认值：） - If true, searches in all available 对象类型s (Eclipse 
- `object_name` （字符串，必填） - Name of the ABAP object
- `object_type（对象类型）` （字符串，必填） - Type of the ABAP object (class, interface, program, table, etc.)

---

<a id="runtimeanalyzeprofilertrace-只读-system"></a>
#### RuntimeAnalyzeProfilerTrace （只读 / System)
**描述：** [runtime] Read profiler trace view and return compact analysis summary (totals + top entries).

**来源：** `src/handlers/system/只读/handleRuntimeAnalyzeProfilerTrace.ts`

**参数：**
- `top` （数字，可选） - Number of top rows for summary. Default: 10.
- `trace_id_or_uri` （字符串，必填） - Profiler trace ID or full trace URI.
- `view` （字符串，可选，默认值：） - 
- `with_system_events` （布尔值，可选） - Include system events.

---

<a id="runtimecreateprofilertraceparameters-只读-system"></a>
#### RuntimeCreateProfilerTraceParameters （只读 / System)
**描述：** [runtime] Create ABAP profiler trace parameters and return profilerId (URI) for profiled execution.

**来源：** `src/handlers/system/只读/handleRuntimeCreateProfilerTraceParameters.ts`

**参数：**
- `aggregate` （布尔值，可选） - 
- `all_db_events` （布尔值，可选） - 
- `all_dynpro_events` （布尔值，可选） - 
- `all_internal_table_events` （布尔值，可选） - 
- `all_misc_abap_statements` （布尔值，可选） - 
- `all_procedural_units` （布尔值，可选） - 
- `all_system_kernel_events` （布尔值，可选） - 
- `amdp_trace` （布尔值，可选） - 
- `描述` （字符串，必填） - Human-readable trace 描述.
- `explicit_on_off` （布尔值，可选） - 
- `max_size_for_trace_file` （数字，可选） - 
- `max_time_for_tracing` （数字，可选） - 
- `sql_trace` （布尔值，可选） - 
- `with_rfc_tracing` （布尔值，可选） - 

---

<a id="runtimegetdumpbyid-只读-system"></a>
#### RuntimeGetDumpById （只读 / System)
**描述：** [runtime] Read a specific ABAP runtime dump. Identify the dump by datetime + user (preferred, 例如 from a CALM event), or pass dump_id directly if already known. Use response_mode to control output detail level.

**来源：** `src/handlers/system/只读/handleRuntimeGetDumpById.ts`

**参数：**
- `datetime` （字符串，可选） - Dump datetime (ISO or "YYYY-MM-DD HH:MM:SS"). Combined with user, uniquely identifies the dump. Preferred over dump_id.
- `dump_id` （字符串，可选） - Full runtime dump ID. Use only when already known; prefer datetime + user otherwise.
- `response_mode` （字符串，可选，默认值：） - Controls what is returned: "payload" — full parsed dump data, "summary" — compact key facts only (title, exception, program, line, user, date…), "both" — summary + full payload.
- `user` （字符串，可选） - SAP username whose dump to read. Required when using datetime lookup.
- `view` （字符串，可选，默认值：） - Dump view mode: default payload, summary section, or formatted long text.

---

<a id="runtimegetprofilertracedata-只读-system"></a>
#### RuntimeGetProfilerTraceData （只读 / System)
**描述：** [runtime] Read profiler trace data by trace id/uri: hitlist, statements, or db accesses. Returns parsed JSON payload.

**来源：** `src/handlers/system/只读/handleRuntimeGetProfilerTraceData.ts`

**参数：**
- `auto_drill_down_threshold` （数字，可选） - Auto drill-down threshold (for statements view).
- `id` （数字，可选） - Statement node ID (for statements view).
- `trace_id_or_uri` （字符串，必填） - Profiler trace ID or full ADT trace URI.
- `view` （字符串，必填） - Trace view to retrieve.
- `with_details` （布尔值，可选） - Include statement details (for statements view).
- `with_system_events` （布尔值，可选） - Include system events.

---

<a id="runtimelistdumps-只读-system"></a>
#### RuntimeListDumps （只读 / System)
**描述：** [runtime] List ABAP runtime dumps with optional user filter and paging. Returns structured list with dump_id, datetime, error type, title, and user.

**来源：** `src/handlers/system/只读/handleRuntimeListDumps.ts`

**参数：**
- `from` （字符串，可选） - Start of time range in YYYYMMDDHHMMSS format (system local time). Narrows results to dumps on or after this datetime.
- `inlinecount` （字符串，可选） - Include total count 元数据.
- `orderby` （字符串，可选） - ADT order by expression.
- `skip` （数字，可选） - Number of records to skip.
- `to` （字符串，可选） - End of time range in YYYYMMDDHHMMSS format (system local time). Narrows results to dumps on or before this datetime.
- `top` （数字，可选） - Maximum number of records to return.
- `user` （字符串，可选） - Optional username filter. If omitted, dumps for all users are returned.

---

<a id="runtimelistprofilertracefiles-只读-system"></a>
#### RuntimeListProfilerTraceFiles （只读 / System)
**描述：** [runtime] List ABAP profiler trace files available in ADT runtime. Returns parsed JSON payload.

**来源：** `src/handlers/system/只读/handleRuntimeListProfilerTraceFiles.ts`

**参数：**
- None

---

<a id="runtimerunclasswithprofiling-只读-system"></a>
#### RuntimeRunClassWithProfiling （只读 / System)
**描述：** [runtime] Execute ABAP 类 with profiler enabled and return created profilerId + traceId.

**来源：** `src/handlers/system/只读/handleRuntimeRunClassWithProfiling.ts`

**参数：**
- `aggregate` （布尔值，可选） - 
- `all_db_events` （布尔值，可选） - 
- `all_dynpro_events` （布尔值，可选） - 
- `all_internal_table_events` （布尔值，可选） - 
- `all_misc_abap_statements` （布尔值，可选） - 
- `all_procedural_units` （布尔值，可选） - 
- `all_system_kernel_events` （布尔值，可选） - 
- `amdp_trace` （布尔值，可选） - 
- `class_name` （字符串，必填） - ABAP 类 name to execute.
- `描述` （字符串，可选） - Profiler trace 描述.
- `explicit_on_off` （布尔值，可选） - 
- `max_size_for_trace_file` （数字，可选） - 
- `max_time_for_tracing` （数字，可选） - 
- `sql_trace` （布尔值，可选） - 
- `with_rfc_tracing` （布尔值，可选） - 

---

<a id="runtimerunprogramwithprofiling-只读-system"></a>
#### RuntimeRunProgramWithProfiling （只读 / System)
**描述：** [runtime] Execute ABAP 程序 with profiler enabled and return created profilerId + traceId.

**来源：** `src/handlers/system/只读/handleRuntimeRunProgramWithProfiling.ts`

**参数：**
- `aggregate` （布尔值，可选） - 
- `all_db_events` （布尔值，可选） - 
- `all_dynpro_events` （布尔值，可选） - 
- `all_internal_table_events` （布尔值，可选） - 
- `all_misc_abap_statements` （布尔值，可选） - 
- `all_procedural_units` （布尔值，可选） - 
- `all_system_kernel_events` （布尔值，可选） - 
- `amdp_trace` （布尔值，可选） - 
- `描述` （字符串，可选） - Profiler trace 描述.
- `explicit_on_off` （布尔值，可选） - 
- `max_size_for_trace_file` （数字，可选） - 
- `max_time_for_tracing` （数字，可选） - 
- `program_name` （字符串，必填） - ABAP 程序 name to execute.
- `sql_trace` （布尔值，可选） - 
- `with_rfc_tracing` （布尔值，可选） - 

---

<a id="只读-table"></a>
### 只读 / 表

<a id="gettablecontents-只读-table"></a>
#### GetTableContents （只读 / Table)
**描述：** 【只读】 Retrieve contents of an ABAP 表.

**来源：** `src/handlers/table/只读/handleGetTableContents.ts`

**参数：**
- None

---

<a id="readtable-只读-table"></a>
#### ReadTable （只读 / Table)
**描述：** 【只读】 Read ABAP 表 定义和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/table/只读/handleReadTable.ts`

**参数：**
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_TABLE).
- `version` （字符串，可选，默认值：） - 要读取的版本: 

---

<a id="只读-transport"></a>
### 只读 / 传输请求

<a id="gettransport-只读-transport"></a>
#### GetTransport （只读 / Transport)
**描述：** 【只读】 Retrieve ABAP transport request information including 元数据, included objects, and status from SAP 系统.

**来源：** `src/handlers/transport/只读/handleGetTransport.ts`

**参数：**
- `include_objects` （布尔值，可选，默认值：）) - Include list of objects in transport (default: true)
- `include_tasks` （布尔值，可选，默认值：）) - Include list of tasks in transport (default: true)
- `transport_number` （字符串，必填） - 传输请求 number （例如：E19K905635, DEVK905123)

---

<a id="listtransports-只读-transport"></a>
#### ListTransports （只读 / Transport)
**描述：** 【只读】 List transport requests for the current or specified user. Returns modifiable and/or released workbench and customizing requests.

**来源：** `src/handlers/transport/只读/handleListTransports.ts`

**参数：**
- `modifiable_only` （布尔值，可选） - Only return modifiable (not yet released) transports. Default: true.
- `user` （字符串，可选） - SAP user name. If not provided, returns transports for the current user.

---

<a id="只读-view"></a>
### 只读 / 视图

<a id="readview-只读-view"></a>
#### ReadView （只读 / View)
**描述：** 【只读】 Read ABAP 视图 (CDS view) 源代码和元数据 (package, responsible, 描述, etc.).

**来源：** `src/handlers/view/只读/handleReadView.ts`

**参数：**
- `version` （字符串，可选，默认值：） - 要读取的版本: 
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_VIEW).

---

*Last updated: 2026-03-14*
