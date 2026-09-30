# 低级工具 - MCP ABAP ADT 服务器

Generated from code in `src/handlers/**` (not from docs).

- 级别：低级
- 工具总数：122

## 导航

- [低级 Group](#低级-group)
  - [行为定义](#低级-behavior-definition)
    - [ActivateBehaviorDefinitionLow](#activatebehaviordefinitionlow-低级-behavior-definition)
    - [CheckBdefLow](#checkbdeflow-低级-behavior-definition)
    - [CreateBehaviorDefinitionLow](#createbehaviordefinitionlow-低级-behavior-definition)
    - [DeleteBehaviorDefinitionLow](#deletebehaviordefinitionlow-低级-behavior-definition)
    - [LockBehaviorDefinitionLow](#lockbehaviordefinitionlow-低级-behavior-definition)
    - [UnlockBehaviorDefinitionLow](#unlockbehaviordefinitionlow-低级-behavior-definition)
    - [UpdateBehaviorDefinitionLow](#updatebehaviordefinitionlow-低级-behavior-definition)
    - [ValidateBehaviorDefinitionLow](#validatebehaviordefinitionlow-低级-behavior-definition)
  - [行为实现](#低级-behavior-implementation)
    - [CreateBehaviorImplementationLow](#createbehaviorimplementationlow-低级-behavior-implementation)
    - [LockBehaviorImplementationLow](#lockbehaviorimplementationlow-低级-behavior-implementation)
    - [ValidateBehaviorImplementationLow](#validatebehaviorimplementationlow-低级-behavior-implementation)
  - [Class](#低级-class)
    - [ActivateClassLow](#activateclasslow-低级-class)
    - [ActivateClassTestClassesLow](#activateclasstestclasseslow-低级-class)
    - [CheckClassLow](#checkclasslow-低级-class)
    - [CreateClassLow](#createclasslow-低级-class)
    - [DeleteClassLow](#deleteclasslow-低级-class)
    - [GetClassUnitTestResultLow](#getclassunittestresultlow-低级-class)
    - [GetClassUnitTestStatusLow](#getclassunitteststatuslow-低级-class)
    - [LockClassLow](#lockclasslow-低级-class)
    - [LockClassTestClassesLow](#lockclasstestclasseslow-低级-class)
    - [RunClassUnitTestsLow](#runclassunittestslow-低级-class)
    - [UnlockClassLow](#unlockclasslow-低级-class)
    - [UnlockClassTestClassesLow](#unlockclasstestclasseslow-低级-class)
    - [UpdateClassLow](#updateclasslow-低级-class)
    - [UpdateClassTestClassesLow](#updateclasstestclasseslow-低级-class)
    - [ValidateClassLow](#validateclasslow-低级-class)
  - [Common](#低级-common)
    - [ActivateObjectLow](#activateobjectlow-低级-common)
    - [CheckObjectLow](#checkobjectlow-低级-common)
    - [DeleteObjectLow](#deleteobjectlow-低级-common)
    - [LockObjectLow](#lockobjectlow-低级-common)
    - [UnlockObjectLow](#unlockobjectlow-低级-common)
    - [ValidateObjectLow](#validateobjectlow-低级-common)
  - [Data Element](#低级-data-element)
    - [ActivateDataElementLow](#activatedataelementlow-低级-data-element)
    - [CheckDataElementLow](#checkdataelementlow-低级-data-element)
    - [CreateDataElementLow](#createdataelementlow-低级-data-element)
    - [DeleteDataElementLow](#deletedataelementlow-低级-data-element)
    - [LockDataElementLow](#lockdataelementlow-低级-data-element)
    - [UnlockDataElementLow](#unlockdataelementlow-低级-data-element)
    - [UpdateDataElementLow](#updatedataelementlow-低级-data-element)
    - [ValidateDataElementLow](#validatedataelementlow-低级-data-element)
  - [Ddlx](#低级-ddlx)
    - [ActivateMetadataExtensionLow](#activate元数据extensionlow-低级-ddlx)
    - [CheckMetadataExtensionLow](#check元数据extensionlow-低级-ddlx)
    - [CreateMetadataExtensionLow](#create元数据extensionlow-低级-ddlx)
    - [DeleteMetadataExtensionLow](#delete元数据extensionlow-低级-ddlx)
    - [LockMetadataExtensionLow](#lock元数据extensionlow-低级-ddlx)
    - [UnlockMetadataExtensionLow](#unlock元数据extensionlow-低级-ddlx)
    - [UpdateMetadataExtensionLow](#update元数据extensionlow-低级-ddlx)
    - [ValidateMetadataExtensionLow](#validate元数据extensionlow-低级-ddlx)
  - [Domain](#低级-domain)
    - [ActivateDomainLow](#activatedomainlow-低级-domain)
    - [CheckDomainLow](#checkdomainlow-低级-domain)
    - [CreateDomainLow](#createdomainlow-低级-domain)
    - [DeleteDomainLow](#deletedomainlow-低级-domain)
    - [LockDomainLow](#lockdomainlow-低级-domain)
    - [UnlockDomainLow](#unlockdomainlow-低级-domain)
    - [UpdateDomainLow](#updatedomainlow-低级-domain)
    - [ValidateDomainLow](#validatedomainlow-低级-domain)
  - [Function](#低级-function)
    - [ActivateFunctionGroupLow](#activatefunctiongrouplow-低级-function)
    - [ActivateFunctionModuleLow](#activatefunctionmodulelow-低级-function)
    - [CheckFunctionGroupLow](#checkfunctiongrouplow-低级-function)
    - [CheckFunctionModuleLow](#checkfunctionmodulelow-低级-function)
    - [CreateFunctionGroupLow](#createfunctiongrouplow-低级-function)
    - [CreateFunctionModuleLow](#createfunctionmodulelow-低级-function)
    - [DeleteFunctionGroupLow](#deletefunctiongrouplow-低级-function)
    - [DeleteFunctionModuleLow](#deletefunctionmodulelow-低级-function)
    - [LockFunctionGroupLow](#lockfunctiongrouplow-低级-function)
    - [LockFunctionModuleLow](#lockfunctionmodulelow-低级-function)
    - [UnlockFunctionGroupLow](#unlockfunctiongrouplow-低级-function)
    - [UnlockFunctionModuleLow](#unlockfunctionmodulelow-低级-function)
    - [UpdateFunctionModuleLow](#updatefunctionmodulelow-低级-function)
    - [ValidateFunctionGroupLow](#validatefunctiongrouplow-低级-function)
    - [ValidateFunctionModuleLow](#validatefunctionmodulelow-低级-function)
  - [Interface](#低级-interface)
    - [ActivateInterfaceLow](#activateinterfacelow-低级-interface)
    - [CheckInterfaceLow](#checkinterfacelow-低级-interface)
    - [CreateInterfaceLow](#createinterfacelow-低级-interface)
    - [DeleteInterfaceLow](#deleteinterfacelow-低级-interface)
    - [LockInterfaceLow](#lockinterfacelow-低级-interface)
    - [UnlockInterfaceLow](#unlockinterfacelow-低级-interface)
    - [UpdateInterfaceLow](#updateinterfacelow-低级-interface)
    - [ValidateInterfaceLow](#validateinterfacelow-低级-interface)
  - [Package](#低级-package)
    - [CheckPackageLow](#checkpackagelow-低级-package)
    - [CreatePackageLow](#createpackagelow-低级-package)
    - [DeletePackageLow](#deletepackagelow-低级-package)
    - [LockPackageLow](#lockpackagelow-低级-package)
    - [UnlockPackageLow](#unlockpackagelow-低级-package)
    - [UpdatePackageLow](#updatepackagelow-低级-package)
    - [ValidatePackageLow](#validatepackagelow-低级-package)
  - [Program](#低级-program)
    - [ActivateProgramLow](#activateprogramlow-低级-program)
    - [CheckProgramLow](#checkprogramlow-低级-program)
    - [CreateProgramLow](#createprogramlow-低级-program)
    - [DeleteProgramLow](#deleteprogramlow-低级-program)
    - [LockProgramLow](#lockprogramlow-低级-program)
    - [UnlockProgramLow](#unlockprogramlow-低级-program)
    - [UpdateProgramLow](#updateprogramlow-低级-program)
    - [ValidateProgramLow](#validateprogramlow-低级-program)
  - [Structure](#低级-structure)
    - [ActivateStructureLow](#activatestructurelow-低级-structure)
    - [CheckStructureLow](#checkstructurelow-低级-structure)
    - [CreateStructureLow](#createstructurelow-低级-structure)
    - [DeleteStructureLow](#deletestructurelow-低级-structure)
    - [LockStructureLow](#lockstructurelow-低级-structure)
    - [UnlockStructureLow](#unlockstructurelow-低级-structure)
    - [UpdateStructureLow](#updatestructurelow-低级-structure)
    - [ValidateStructureLow](#validatestructurelow-低级-structure)
  - [System](#低级-system)
    - [GetNodeStructureLow](#getnodestructurelow-低级-system)
    - [GetObjectStructureLow](#getobjectstructurelow-低级-system)
    - [GetVirtualFoldersLow](#getvirtualfolderslow-低级-system)
  - [Table](#低级-table)
    - [ActivateTableLow](#activatetablelow-低级-table)
    - [CheckTableLow](#checktablelow-低级-table)
    - [CreateTableLow](#createtablelow-低级-table)
    - [DeleteTableLow](#deletetablelow-低级-table)
    - [LockTableLow](#locktablelow-低级-table)
    - [UnlockTableLow](#unlocktablelow-低级-table)
    - [UpdateTableLow](#updatetablelow-低级-table)
    - [ValidateTableLow](#validatetablelow-低级-table)
  - [Transport](#低级-transport)
    - [CreateTransportLow](#createtransportlow-低级-transport)
  - [View](#低级-view)
    - [ActivateViewLow](#activateviewlow-低级-view)
    - [CheckViewLow](#checkviewlow-低级-view)
    - [CreateViewLow](#createviewlow-低级-view)
    - [DeleteViewLow](#deleteviewlow-低级-view)
    - [LockViewLow](#lockviewlow-低级-view)
    - [UnlockViewLow](#unlockviewlow-低级-view)
    - [UpdateViewLow](#updateviewlow-低级-view)
    - [ValidateViewLow](#validateviewlow-低级-view)

---

<a id="低级-group"></a>
## 低级 Group

<a id="低级-behavior-definition"></a>
### 低级 / 行为定义

<a id="activatebehaviordefinitionlow-低级-behavior-definition"></a>
#### ActivateBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Activate an ABAP 行为定义. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/behavior_definition/low/handleActivateBehaviorDefinition.ts`

**参数：**
- `name` （字符串，必填） - 行为定义名称 (root entity, 例如, ZI_MY_ENTITY).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkbdeflow-低级-behavior-definition"></a>
#### CheckBdefLow （低级 / 行为定义)
**描述：** [low级】 Perform syntax check on an ABAP 行为定义. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/behavior_definition/low/handleCheckBehaviorDefinition.ts`

**参数：**
- `name` （字符串，必填） - BehaviorDefinition name （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="createbehaviordefinitionlow-低级-behavior-definition"></a>
#### CreateBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Create a new ABAP 行为定义. - use CreateBehaviorDefinition (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/behavior_definition/low/handleCreateBehaviorDefinition.ts`

**参数：**
- `描述` （字符串，必填） - 行为定义 描述.
- `implementation_type` （字符串，必填） - Implementation type: 
- `name` （字符串，必填） - 行为定义 name （例如：ZI_MY_BDEF).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `root_entity` （字符串，必填） - Root entity name （例如：ZI_MY_ENTITY).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required.

---

<a id="deletebehaviordefinitionlow-低级-behavior-definition"></a>
#### DeleteBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Delete an ABAP 行为定义 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/behavior_definition/low/handleDeleteBehaviorDefinition.ts`

**参数：**
- `name` （字符串，必填） - BehaviorDefinition name （例如：ZI_MY_BDEF).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockbehaviordefinitionlow-低级-behavior-definition"></a>
#### LockBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Lock an ABAP 行为定义 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/behavior_definition/low/handleLockBehaviorDefinition.ts`

**参数：**
- `name` （字符串，必填） - BehaviorDefinition name （例如：ZI_MY_BDEF).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockbehaviordefinitionlow-低级-behavior-definition"></a>
#### UnlockBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Unlock an ABAP 行为定义 after modification. Must use the same session_id and lock_handle from LockBehaviorDefinition operation.

**来源：** `src/handlers/behavior_definition/low/handleUnlockBehaviorDefinition.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockBehaviorDefinition operation.
- `name` （字符串，必填） - BehaviorDefinition name （例如：ZI_MY_BDEF).
- `session_id` （字符串，必填） - Session ID from LockBehaviorDefinition operation. Must be the same as used in LockBehaviorDefinition.
- `session_state` （对象，可选） - Session state from LockBehaviorDefinition (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updatebehaviordefinitionlow-低级-behavior-definition"></a>
#### UpdateBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Update 源代码 of an existing ABAP 行为定义. Requires lock handle from LockObject. - use UpdateBehaviorDefinition (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/behavior_definition/low/handleUpdateBehaviorDefinition.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `name` （字符串，必填） - 行为定义名称 （例如：ZOK_C_TEST_0001). Behavior definition must already exist.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `source_code` （字符串，必填） - Complete behavior definition 源代码.
- `transport_request` （字符串，可选） - 传输请求 number (required for transportable packages).

---

<a id="validatebehaviordefinitionlow-低级-behavior-definition"></a>
#### ValidateBehaviorDefinitionLow （低级 / 行为定义)
**描述：** [low级】 Validate an ABAP 行为定义 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/behavior_definition/low/handleValidateBehaviorDefinition.ts`

**参数：**
- `描述` （字符串，必填） - BehaviorDefinition 描述. Required for validation.
- `implementation_type` （字符串，必填） - Implementation type: 
- `name` （字符串，必填） - BehaviorDefinition name to validate （例如：ZI_MY_BDEF).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `root_entity` （字符串，必填） - Root entity name （例如：ZI_MY_ENTITY). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-behavior-implementation"></a>
### 低级 / 行为实现

<a id="createbehaviorimplementationlow-低级-behavior-implementation"></a>
#### CreateBehaviorImplementationLow （低级 / 行为实现)
**描述：** [low级】 Create a new ABAP 行为实现 class with full workflow (create, lock, update main source, update implementations, unlock, activate). - use CreateBehaviorImplementation (高级) for additional validation.

**来源：** `src/handlers/behavior_implementation/low/handleCreateBehaviorImplementation.ts`

**参数：**
- `behavior_definition` （字符串，必填） - 行为定义 name （例如：ZI_MY_ENTITY). Required.
- `class_name` （字符串，必填） - 行为实现 class name （例如：ZBP_MY_ENTITY). Must follow SAP naming conventions.
- `描述` （字符串，必填） - Class 描述.
- `implementation_code` （字符串，可选） - Implementation code for the implementations include （可选）.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="lockbehaviorimplementationlow-低级-behavior-implementation"></a>
#### LockBehaviorImplementationLow （低级 / 行为实现)
**描述：** [low级】 Lock an ABAP 行为实现 class for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/behavior_implementation/low/handleLockBehaviorImplementation.ts`

**参数：**
- `class_name` （字符串，必填） - 行为实现 class name （例如：ZBP_MY_ENTITY).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="validatebehaviorimplementationlow-低级-behavior-implementation"></a>
#### ValidateBehaviorImplementationLow （低级 / 行为实现)
**描述：** [low级】 Validate an ABAP 行为实现 class name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/behavior_implementation/low/handleValidateBehaviorImplementation.ts`

**参数：**
- `behavior_definition` （字符串，必填） - 行为定义 name （例如：ZI_MY_ENTITY). Required for validation.
- `class_name` （字符串，必填） - 行为实现 class name to validate （例如：ZBP_MY_ENTITY).
- `描述` （字符串，必填） - Class 描述. Required for validation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-class"></a>
### 低级 / 类

<a id="activateclasslow-低级-class"></a>
#### ActivateClassLow （低级 / Class)
**描述：** [low级】 Activate an ABAP 类. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/class/low/handleActivateClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="activateclasstestclasseslow-低级-class"></a>
#### ActivateClassTestClassesLow （低级 / Class)
**描述：** [low级】 Activate ABAP Unit test classes include for an existing class. Should be executed after updating and unlocking test classes.

**来源：** `src/handlers/class/low/handleActivateClassTestClasses.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `test_class_name` （字符串，可选） - Optional ABAP Unit test class name （例如：LTCL_MY_CLASS). Defaults to auto-detected value.

---

<a id="checkclasslow-低级-class"></a>
#### CheckClassLow （低级 / Class)
**描述：** [low级】 Perform syntax check on an ABAP 类. Can check existing class (active/inactive) or hypothetical 源代码. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/class/low/handleCheckClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS)
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `source_code` （字符串，可选） - Optional: 源代码 to validate. If provided, validates hypothetical code without creating object. Must include complete CLASS DEFINITION and IMPLEMENTATION sections.
- `version` （字符串，可选） - Version to check: 

---

<a id="createclasslow-低级-class"></a>
#### CreateClassLow （低级 / Class)
**描述：** [low级】 Create a new ABAP 类. - use CreateClass (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/class/low/handleCreateClass.ts`

**参数：**
- `abstract` (boolean, optional (default: false).)) - Mark class as abstract (optional, default: false).
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_TEST_CLASS_001). Must follow SAP naming conventions.
- `create_protected` (boolean, optional (default: false).)) - Create protected section (optional, default: false).
- `描述` （字符串，必填） - Class 描述.
- `final` (boolean, optional (default: false).)) - Mark class as final (optional, default: false).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `superclass` （字符串，可选） - Superclass name （可选）.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deleteclasslow-低级-class"></a>
#### DeleteClassLow （低级 / Class)
**描述：** [low级】 Delete an ABAP 类 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/class/low/handleDeleteClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="getclassunittestresultlow-低级-class"></a>
#### GetClassUnitTestResultLow （低级 / Class)
**描述：** [low级】 Retrieve ABAP Unit run result (ABAPUnit or JUnit XML) for a completed run_id.

**来源：** `src/handlers/class/low/handleGetClassUnitTestResult.ts`

**参数：**
- `format` （字符串，可选） - Preferred response format. Defaults to 
- `run_id` （字符串，必填） - Run identifier returned by RunClassUnitTestsLow.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `with_navigation_uris` （布尔值，可选） - Optional flag to request navigation URIs in SAP response (default true).

---

<a id="getclassunitteststatuslow-低级-class"></a>
#### GetClassUnitTestStatusLow （低级 / Class)
**描述：** [low级】 Retrieve ABAP Unit run status XML for a previously started run_id.

**来源：** `src/handlers/class/low/handleGetClassUnitTestStatus.ts`

**参数：**
- `run_id` （字符串，必填） - Run identifier returned by RunClassUnitTestsLow.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `with_long_polling` （布尔值，可选） - Optional flag to enable SAP long-polling (default true).

---

<a id="lockclasslow-低级-class"></a>
#### LockClassLow （低级 / Class)
**描述：** [low级】 Lock an ABAP 类 for modification. Uses session from HandlerContext. Returns lock handle that must be used in subsequent update/unlock operations.

**来源：** `src/handlers/class/low/handleLockClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).

---

<a id="lockclasstestclasseslow-低级-class"></a>
#### LockClassTestClassesLow （低级 / Class)
**描述：** [low级】 Lock ABAP Unit test classes include (CLAS/OC testclasses) for the specified class. Returns a test_classes_lock_handle for subsequent update/unlock operations using the same session.

**来源：** `src/handlers/class/low/handleLockClassTestClasses.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="runclassunittestslow-低级-class"></a>
#### RunClassUnitTestsLow （低级 / Class)
**描述：** [low级】 Start an ABAP Unit test run for provided class test definitions. Returns run_id extracted from SAP response headers.

**来源：** `src/handlers/class/low/handleRunClassUnitTests.ts`

**参数：**
- `context` （字符串，可选） - Optional context string shown in SAP tools.
- `duration` （对象，可选） - 
- `risk_level` （对象，可选） - 
- `scope` （对象，可选） - 
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `tests` (array, required) - List of container/test class pairs to execute.
- `title` （字符串，可选） - Optional title for the ABAP Unit run.

---

<a id="unlockclasslow-低级-class"></a>
#### UnlockClassLow （低级 / Class)
**描述：** [low级】 Unlock an ABAP 类 after modification. Uses session from HandlerContext. Must use the same lock_handle from LockClass operation.

**来源：** `src/handlers/class/low/handleUnlockClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `lock_handle` （字符串，必填） - Lock handle from LockClass operation.

---

<a id="unlockclasstestclasseslow-低级-class"></a>
#### UnlockClassTestClassesLow （低级 / Class)
**描述：** [low级】 Unlock ABAP Unit test classes include for a class using the test_classes_lock_handle obtained from LockClassTestClassesLow.

**来源：** `src/handlers/class/low/handleUnlockClassTestClasses.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `lock_handle` （字符串，必填） - Lock handle returned by LockClassTestClassesLow.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updateclasslow-低级-class"></a>
#### UpdateClassLow （低级 / Class)
**描述：** [low级】 Update 源代码 of an existing ABAP 类. Uses session from HandlerContext. Requires lock handle from LockClass operation. - use UpdateClass (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/class/low/handleUpdateClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_TEST_CLASS_001). Class must already exist.
- `lock_handle` （字符串，必填） - Lock handle from LockClass operation. Required for update operation.
- `source_code` （字符串，必填） - Complete ABAP 类 源代码 including CLASS DEFINITION and IMPLEMENTATION sections.

---

<a id="updateclasstestclasseslow-低级-class"></a>
#### UpdateClassTestClassesLow （低级 / Class)
**描述：** [low级】 Upload ABAP Unit test include 源代码 for an existing class. Requires test_classes_lock_handle from LockClassTestClassesLow.

**来源：** `src/handlers/class/low/handleUpdateClassTestClasses.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 （例如：ZCL_MY_CLASS).
- `lock_handle` （字符串，必填） - Test classes lock handle from LockClassTestClassesLow.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `test_class_source` （字符串，必填） - Complete ABAP Unit test class 源代码.

---

<a id="validateclasslow-低级-class"></a>
#### ValidateClassLow （低级 / Class)
**描述：** [low级】 Validate an ABAP 类 name before creation. Checks if the name is valid, available, and validates package, 描述, and superclass if provided. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/class/low/handleValidateClass.ts`

**参数：**
- `class_name` （字符串，必填） - 类名称 to validate （例如：ZCL_MY_CLASS)
- `描述` （字符串，必填） - Description for validation （必填）.
- `package_name` （字符串，必填） - 包名称 for validation （必填）.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `superclass` （字符串，可选） - Optional superclass name for validation （例如：CL_OBJECT)

---

<a id="低级-common"></a>
### 低级 / Common

<a id="activateobjectlow-低级-common"></a>
#### ActivateObjectLow （低级 / Common)
**描述：** [low级】 Activate one or multiple ABAP repository objects. Works with any 对象类型; URI is auto-generated from name and type.

**来源：** `src/handlers/common/low/handleActivateObject.ts`

**参数：**
- `objects` (array, required) - Array of objects to activate. Each object must have 
- `preaudit` （布尔值，可选） - Request pre-audit before activation. Default: true

---

<a id="checkobjectlow-低级-common"></a>
#### CheckObjectLow （低级 / Common)
**描述：** [low级】 Perform syntax check on an ABAP object without activation. Returns syntax errors, warnings, and messages.

**来源：** `src/handlers/common/low/handleCheckObject.ts`

**参数：**
- `object_name` （字符串，必填） - 对象名称 （例如：ZCL_MY_CLASS, Z_MY_PROGRAM)
- `object_type（对象类型）` （字符串，必填） - 对象类型
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `version` （字符串，可选） - Version to check: 

---

<a id="deleteobjectlow-低级-common"></a>
#### DeleteObjectLow （低级 / Common)
**描述：** [low级】 Delete an ABAP object via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/common/low/handleDeleteObject.ts`

**参数：**
- `function_group_name` （字符串，可选） - Required only for function_module type
- `object_name` （字符串，必填） - 对象名称 （例如：ZCL_MY_CLASS)
- `object_type（对象类型）` （字符串，必填） - 对象类型 (class/program/interface/function_group/function_module/table/structure/view/domain/data_element/behavior_definition/元数据_extension)
- `transport_request` （字符串，可选） - 传输请求 number

---

<a id="lockobjectlow-低级-common"></a>
#### LockObjectLow （低级 / Common)
**描述：** [low级】 Lock an ABAP object for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/common/low/handleLockObject.ts`

**参数：**
- `object_name` （字符串，必填） - 对象名称 （例如：ZCL_MY_CLASS, Z_MY_PROGRAM, ZIF_MY_INTERFACE). For function modules, use format GROUP|FM_NAME
- `object_type（对象类型）` （字符串，必填） - 对象类型
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `super_package` （字符串，可选） - Super package (required for package locking)

---

<a id="unlockobjectlow-低级-common"></a>
#### UnlockObjectLow （低级 / Common)
**描述：** [low级】 Unlock an ABAP object after modification. Must use the same session_id and lock_handle from the LockObject operation.

**来源：** `src/handlers/common/low/handleUnlockObject.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockObject operation
- `object_name` （字符串，必填） - 对象名称 （例如：ZCL_MY_CLASS, Z_MY_PROGRAM, ZIF_MY_INTERFACE). For function modules, use format GROUP|FM_NAME
- `object_type（对象类型）` （字符串，必填） - 对象类型
- `session_id` （字符串，必填） - Session ID from LockObject operation. Must be the same session.
- `session_state` （对象，可选） - Session state from LockObject (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="validateobjectlow-低级-common"></a>
#### ValidateObjectLow （低级 / Common)
**描述：** [low级】 Validate an ABAP 对象名称 before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/common/low/handleValidateObject.ts`

**参数：**
- `behavior_definition` （字符串，可选） - Optional behavior definition name (required for behavior_implementation validation)
- `描述` （字符串，可选） - Optional 描述 for validation
- `implementation_type` （字符串，可选） - Implementation type: 
- `object_name` （字符串，必填） - 对象名称 to validate （例如：ZCL_MY_CLASS, Z_MY_PROGRAM, ZIF_MY_INTERFACE)
- `object_type（对象类型）` （字符串，必填） - 对象类型: 
- `package_name` （字符串，可选） - Optional 包名称 for validation
- `root_entity` （字符串，可选） - Root entity name (required for behavior_definition validation)
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-data-element"></a>
### 低级 / 数据元素

<a id="activatedataelementlow-低级-data-element"></a>
#### ActivateDataElementLow （低级 / Data Element)
**描述：** [low级】 Activate an ABAP 数据元素. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/data_element/low/handleActivateDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - 数据元素名称 （例如：ZDT_MY_ELEMENT).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkdataelementlow-低级-data-element"></a>
#### CheckDataElementLow （低级 / Data Element)
**描述：** [low级】 Perform syntax check on an ABAP 数据元素. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/data_element/low/handleCheckDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - DataElement name （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="createdataelementlow-低级-data-element"></a>
#### CreateDataElementLow （低级 / Data Element)
**描述：** [low级】 Create a new ABAP 数据元素. - use CreateDataElement (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/data_element/low/handleCreateDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - DataElement name （例如：Z_TEST_PROGRAM). Must follow SAP naming conventions.
- `data_type` （字符串，可选） - Data type （例如：CHAR, NUMC) or domain name when type_kind is 
- `decimals` （数字，可选） - Decimal places (for predefinedAbapType or refToPredefinedAbapType)
- `描述` （字符串，必填） - DataElement 描述.
- `length` （数字，可选） - Data type length (for predefinedAbapType or refToPredefinedAbapType)
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.
- `type_kind` （字符串，可选） - Type kind: 
- `type_name` （字符串，可选） - Type name: domain name (when type_kind is 

---

<a id="deletedataelementlow-低级-data-element"></a>
#### DeleteDataElementLow （低级 / Data Element)
**描述：** [low级】 Delete an ABAP 数据元素 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/data_element/low/handleDeleteDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - DataElement name （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockdataelementlow-低级-data-element"></a>
#### LockDataElementLow （低级 / Data Element)
**描述：** [low级】 Lock an ABAP 数据元素 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/data_element/low/handleLockDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - DataElement name （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockdataelementlow-低级-data-element"></a>
#### UnlockDataElementLow （低级 / Data Element)
**描述：** [low级】 Unlock an ABAP 数据元素 after modification. Must use the same session_id and lock_handle from LockDataElement operation.

**来源：** `src/handlers/data_element/low/handleUnlockDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - DataElement name （例如：Z_MY_PROGRAM).
- `lock_handle` （字符串，必填） - Lock handle from LockDataElement operation.
- `session_id` （字符串，必填） - Session ID from LockDataElement operation. Must be the same as used in LockDataElement.
- `session_state` （对象，可选） - Session state from LockDataElement (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updatedataelementlow-低级-data-element"></a>
#### UpdateDataElementLow （低级 / Data Element)
**描述：** [low级】 Update properties of an existing ABAP 数据元素. Requires lock handle from LockObject. - use UpdateDataElement (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/data_element/low/handleUpdateDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - 数据元素名称 （例如：ZOK_E_TEST_0001). Data element must already exist.
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `properties` (object, required) - Data element properties object. Can include: 描述, type_name, type_kind, data_type, field_label_short, field_label_medium, field_label_long, etc.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="validatedataelementlow-低级-data-element"></a>
#### ValidateDataElementLow （低级 / Data Element)
**描述：** [low级】 Validate an ABAP 数据元素 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/data_element/low/handleValidateDataElement.ts`

**参数：**
- `data_element_name` （字符串，必填） - DataElement name to validate （例如：Z_MY_PROGRAM).
- `描述` （字符串，必填） - DataElement 描述. Required for validation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-ddlx"></a>
### 低级 / Ddlx

<a id="activate元数据extensionlow-低级-ddlx"></a>
#### ActivateMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Activate an ABAP 元数据扩展. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/ddlx/low/handleActivateMetadataExtension.ts`

**参数：**
- `name` （字符串，必填） - 元数据扩展名称 （例如：ZC_MY_EXTENSION).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="check元数据extensionlow-低级-ddlx"></a>
#### CheckMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Perform syntax check on an ABAP 元数据扩展. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/ddlx/low/handleCheckMetadataExtension.ts`

**参数：**
- `name` （字符串，必填） - MetadataExtension name （例如：ZI_MY_DDLX).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="create元数据extensionlow-低级-ddlx"></a>
#### CreateMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Create a new ABAP Metadata Extension. - use CreateMetadataExtension (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/ddlx/low/handleCreateMetadataExtension.ts`

**参数：**
- `描述` （字符串，必填） - Metadata Extension 描述.
- `master_language` （字符串，可选） - Master language (optional, 例如, 
- `name` （字符串，必填） - Metadata Extension name （例如：ZI_MY_DDLX).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional for local objects.

---

<a id="delete元数据extensionlow-低级-ddlx"></a>
#### DeleteMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Delete an ABAP 元数据扩展 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/ddlx/low/handleDeleteMetadataExtension.ts`

**参数：**
- `name` （字符串，必填） - MetadataExtension name （例如：ZI_MY_DDLX).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lock元数据extensionlow-低级-ddlx"></a>
#### LockMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Lock an ABAP 元数据扩展 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/ddlx/low/handleLockMetadataExtension.ts`

**参数：**
- `name` （字符串，必填） - MetadataExtension name （例如：ZI_MY_DDLX).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlock元数据extensionlow-低级-ddlx"></a>
#### UnlockMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Unlock an ABAP 元数据扩展 after modification. Must use the same session_id and lock_handle from LockMetadataExtension operation.

**来源：** `src/handlers/ddlx/low/handleUnlockMetadataExtension.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockMetadataExtension operation.
- `name` （字符串，必填） - MetadataExtension name （例如：ZI_MY_DDLX).
- `session_id` （字符串，必填） - Session ID from LockMetadataExtension operation. Must be the same as used in LockMetadataExtension.
- `session_state` （对象，可选） - Session state from LockMetadataExtension (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="update元数据extensionlow-低级-ddlx"></a>
#### UpdateMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Update 源代码 of an existing ABAP 元数据扩展. Requires lock handle from LockObject. - use UpdateMetadataExtension (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/ddlx/low/handleUpdateMetadataExtension.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `name` （字符串，必填） - 元数据扩展名称 （例如：ZOK_C_TEST_0001). Metadata extension must already exist.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `source_code` （字符串，必填） - Complete 元数据 extension 源代码.

---

<a id="validate元数据extensionlow-低级-ddlx"></a>
#### ValidateMetadataExtensionLow （低级 / Ddlx)
**描述：** [low级】 Validate an ABAP 元数据扩展 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/ddlx/low/handleValidateMetadataExtension.ts`

**参数：**
- `描述` （字符串，必填） - MetadataExtension 描述.
- `name` （字符串，必填） - MetadataExtension name to validate （例如：ZI_MY_DDLX).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-domain"></a>
### 低级 / 域

<a id="activatedomainlow-低级-domain"></a>
#### ActivateDomainLow （低级 / Domain)
**描述：** [low级】 Activate an ABAP 域. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/domain/low/handleActivateDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：ZDM_MY_DOMAIN).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkdomainlow-低级-domain"></a>
#### CheckDomainLow （低级 / Domain)
**描述：** [low级】 Perform syntax check on an ABAP 域. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/domain/low/handleCheckDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="createdomainlow-低级-domain"></a>
#### CreateDomainLow （低级 / Domain)
**描述：** [low级】 Create a new ABAP 域. - use CreateDomain (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/domain/low/handleCreateDomain.ts`

**参数：**
- `描述` （字符串，必填） - Domain 描述.
- `domain_name` （字符串，必填） - 域名称 （例如：Z_TEST_PROGRAM). Must follow SAP naming conventions.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletedomainlow-低级-domain"></a>
#### DeleteDomainLow （低级 / Domain)
**描述：** [low级】 Delete an ABAP 域 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/domain/low/handleDeleteDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockdomainlow-低级-domain"></a>
#### LockDomainLow （低级 / Domain)
**描述：** [low级】 Lock an ABAP 域 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/domain/low/handleLockDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockdomainlow-低级-domain"></a>
#### UnlockDomainLow （低级 / Domain)
**描述：** [low级】 Unlock an ABAP 域 after modification. Must use the same session_id and lock_handle from LockDomain operation.

**来源：** `src/handlers/domain/low/handleUnlockDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：Z_MY_PROGRAM).
- `lock_handle` （字符串，必填） - Lock handle from LockDomain operation.
- `session_id` （字符串，必填） - Session ID from LockDomain operation. Must be the same as used in LockDomain.
- `session_state` （对象，可选） - Session state from LockDomain (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updatedomainlow-低级-domain"></a>
#### UpdateDomainLow （低级 / Domain)
**描述：** [low级】 Update properties of an existing ABAP 域. Requires lock handle from LockObject. - use UpdateDomain (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/domain/low/handleUpdateDomain.ts`

**参数：**
- `domain_name` （字符串，必填） - 域名称 （例如：ZOK_D_TEST_0001). Domain must already exist.
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `properties` (object, required) - Domain properties object. Can include: 描述, datatype, length, decimals, conversion_exit, lowercase, sign_exists, value_table, fixed_values, etc.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="validatedomainlow-低级-domain"></a>
#### ValidateDomainLow （低级 / Domain)
**描述：** [low级】 Validate an ABAP 域 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/domain/low/handleValidateDomain.ts`

**参数：**
- `描述` （字符串，必填） - Domain 描述 (required for validation).
- `domain_name` （字符串，必填） - 域名称 to validate （例如：Z_MY_PROGRAM).
- `package_name` （字符串，必填） - 包名称 (required for validation).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-function"></a>
### 低级 / Function

<a id="activatefunctiongrouplow-低级-function"></a>
#### ActivateFunctionGroupLow （低级 / Function)
**描述：** [low级】 Activate an ABAP 函数组. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/function/low/handleActivateFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：Z_FG_TEST).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="activatefunctionmodulelow-低级-function"></a>
#### ActivateFunctionModuleLow （低级 / Function)
**描述：** [low级】 Activate an ABAP 函数模块. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/function/low/handleActivateFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：Z_FG_TEST).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_FM_TEST).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkfunctiongrouplow-低级-function"></a>
#### CheckFunctionGroupLow （低级 / Function)
**描述：** [low级】 Perform syntax check on an ABAP 函数组. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/function/low/handleCheckFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkfunctionmodulelow-低级-function"></a>
#### CheckFunctionModuleLow （低级 / Function)
**描述：** [low级】 Perform syntax check on an ABAP 函数模块. Returns syntax errors, warnings, and messages. Requires function group name. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/function/low/handleCheckFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：Z_FUGR_TEST_0001)
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_TEST_FM)
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `version` （字符串，可选） - Version to check: 

---

<a id="createfunctiongrouplow-低级-function"></a>
#### CreateFunctionGroupLow （低级 / Function)
**描述：** [low级】 Create a new ABAP 函数组. - use CreateFunctionGroup (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/function/low/handleCreateFunctionGroup.ts`

**参数：**
- `描述` （字符串，必填） - Function group 描述.
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZFG_MY_GROUP). Must follow SAP naming conventions.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="createfunctionmodulelow-低级-function"></a>
#### CreateFunctionModuleLow （低级 / Function)
**描述：** [low级】 Create a new ABAP 函数模块. - use CreateFunctionModule (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/function/low/handleCreateFunctionModule.ts`

**参数：**
- `描述` （字符串，必填） - Function module 描述.
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZFG_MY_GROUP).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_MY_FUNCTION).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletefunctiongrouplow-低级-function"></a>
#### DeleteFunctionGroupLow （低级 / Function)
**描述：** [low级】 Delete an ABAP 函数组 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/function/low/handleDeleteFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="deletefunctionmodulelow-低级-function"></a>
#### DeleteFunctionModuleLow （低级 / Function)
**描述：** [low级】 Delete an ABAP 函数模块 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/function/low/handleDeleteFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZFG_MY_GROUP).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_MY_FUNCTION).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockfunctiongrouplow-低级-function"></a>
#### LockFunctionGroupLow （低级 / Function)
**描述：** [low级】 Lock an ABAP 函数组 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/function/low/handleLockFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="lockfunctionmodulelow-低级-function"></a>
#### LockFunctionModuleLow （低级 / Function)
**描述：** [low级】 Lock an ABAP 函数模块 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/function/low/handleLockFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZFG_MY_GROUP).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_MY_FUNCTION).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockfunctiongrouplow-低级-function"></a>
#### UnlockFunctionGroupLow （低级 / Function)
**描述：** [low级】 Unlock an ABAP 函数组 after modification. Must use the same session_id and lock_handle from LockFunctionGroup operation.

**来源：** `src/handlers/function/low/handleUnlockFunctionGroup.ts`

**参数：**
- `function_group_name` （字符串，必填） - FunctionGroup name （例如：Z_MY_PROGRAM).
- `lock_handle` （字符串，必填） - Lock handle from LockFunctionGroup operation.
- `session_id` （字符串，必填） - Session ID from LockFunctionGroup operation. Must be the same as used in LockFunctionGroup.
- `session_state` （对象，可选） - Session state from LockFunctionGroup (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockfunctionmodulelow-低级-function"></a>
#### UnlockFunctionModuleLow （低级 / Function)
**描述：** [low级】 Unlock an ABAP 函数模块 after modification. Must use the same session_id and lock_handle from LockFunctionModule operation.

**来源：** `src/handlers/function/low/handleUnlockFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 （例如：ZFG_MY_GROUP).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_MY_FUNCTION).
- `lock_handle` （字符串，必填） - Lock handle from LockFunctionModule operation.
- `session_id` （字符串，必填） - Session ID from LockFunctionModule operation. Must be the same as used in LockFunctionModule.
- `session_state` （对象，可选） - Session state from LockFunctionModule (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updatefunctionmodulelow-低级-function"></a>
#### UpdateFunctionModuleLow （低级 / Function)
**描述：** [low级】 Update 源代码 of an existing ABAP 函数模块. Requires lock handle from LockObject and function group name. - use UpdateFunctionModule (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/function/low/handleUpdateFunctionModule.ts`

**参数：**
- `function_group_name` （字符串，必填） - 函数组名称 containing the function module （例如：Z_TEST_FG).
- `function_module_name` （字符串，必填） - 函数模块名称 （例如：Z_TEST_FM). Function module must already exist.
- `lock_handle` （字符串，必填） - Lock handle from LockFunctionModule. Required for update operation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `source_code` （字符串，必填） - Complete ABAP 函数模块 源代码.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects locked in a request.

---

<a id="validatefunctiongrouplow-低级-function"></a>
#### ValidateFunctionGroupLow （低级 / Function)
**描述：** [low级】 Validate an ABAP 函数组 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/function/low/handleValidateFunctionGroup.ts`

**参数：**
- `描述` （字符串，可选） - Optional 描述 for validation
- `function_group_name` （字符串，必填） - FunctionGroup name to validate （例如：Z_MY_PROGRAM).
- `package_name` （字符串，可选） - 包名称 for validation (optional but recommended).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="validatefunctionmodulelow-低级-function"></a>
#### ValidateFunctionModuleLow （低级 / Function)
**描述：** [low级】 Validate an ABAP 函数模块 name before creation. Checks if the name is valid and available. Requires function group name. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/function/low/handleValidateFunctionModule.ts`

**参数：**
- `描述` （字符串，可选） - Optional 描述 for validation
- `function_group_name` （字符串，必填） - 函数组名称 （例如：Z_FUGR_TEST_0001)
- `function_module_name` （字符串，必填） - 函数模块名称 to validate （例如：Z_TEST_FM)
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-interface"></a>
### 低级 / 接口

<a id="activateinterfacelow-低级-interface"></a>
#### ActivateInterfaceLow （低级 / Interface)
**描述：** [low级】 Activate an ABAP 接口. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/interface/low/handleActivateInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_MY_INTERFACE).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkinterfacelow-低级-interface"></a>
#### CheckInterfaceLow （低级 / Interface)
**描述：** [low级】 Perform syntax check on an ABAP 接口. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/interface/low/handleCheckInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="createinterfacelow-低级-interface"></a>
#### CreateInterfaceLow （低级 / Interface)
**描述：** [low级】 Create a new ABAP 接口. - use CreateInterface (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/interface/low/handleCreateInterface.ts`

**参数：**
- `描述` （字符串，必填） - Interface 描述.
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_TEST_INTERFACE). Must follow SAP naming conventions.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deleteinterfacelow-低级-interface"></a>
#### DeleteInterfaceLow （低级 / Interface)
**描述：** [low级】 Delete an ABAP 接口 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/interface/low/handleDeleteInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockinterfacelow-低级-interface"></a>
#### LockInterfaceLow （低级 / Interface)
**描述：** [low级】 Lock an ABAP 接口 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/interface/low/handleLockInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_MY_INTERFACE).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockinterfacelow-低级-interface"></a>
#### UnlockInterfaceLow （低级 / Interface)
**描述：** [low级】 Unlock an ABAP 接口 after modification. Must use the same session_id and lock_handle from LockInterface operation.

**来源：** `src/handlers/interface/low/handleUnlockInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：Z_MY_PROGRAM).
- `lock_handle` （字符串，必填） - Lock handle from LockInterface operation.
- `session_id` （字符串，必填） - Session ID from LockInterface operation. Must be the same as used in LockInterface.
- `session_state` （对象，可选） - Session state from LockInterface (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updateinterfacelow-低级-interface"></a>
#### UpdateInterfaceLow （低级 / Interface)
**描述：** [low级】 Update 源代码 of an existing ABAP 接口. Requires lock handle from LockObject. - use UpdateInterface (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/interface/low/handleUpdateInterface.ts`

**参数：**
- `interface_name` （字符串，必填） - 接口名称 （例如：ZIF_TEST_INTERFACE). Interface must already exist.
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `source_code` （字符串，必填） - Complete ABAP 接口 源代码.

---

<a id="validateinterfacelow-低级-interface"></a>
#### ValidateInterfaceLow （低级 / Interface)
**描述：** [low级】 Validate an ABAP 接口 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/interface/low/handleValidateInterface.ts`

**参数：**
- `描述` （字符串，必填） - Interface 描述. Required for validation.
- `interface_name` （字符串，必填） - 接口名称 to validate （例如：Z_MY_PROGRAM).
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-package"></a>
### 低级 / 包

<a id="checkpackagelow-低级-package"></a>
#### CheckPackageLow （低级 / Package)
**描述：** [low级】 Perform syntax check on an ABAP 包. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/package/low/handleCheckPackage.ts`

**参数：**
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_TEST_0002).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `super_package` （字符串，必填） - Super package (parent package) name （例如：ZOK_PACKAGE). Required.

---

<a id="createpackagelow-低级-package"></a>
#### CreatePackageLow （低级 / Package)
**描述：** [low级】 Create a new ABAP 包. - use CreatePackage (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/package/low/handleCreatePackage.ts`

**参数：**
- `application_component` （字符串，可选） - Application component （例如：BC-ABA).
- `描述` （字符串，必填） - Package 描述.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_TEST_0002). Must follow SAP naming conventions.
- `package_type` （字符串，可选） - Package type (development/structure). Defaults to development.
- `record_changes` （布尔值，可选） - Enable change recording for the package. Required for transportable packages (non-$TMP). Default: false.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `software_component` （字符串，可选） - Software component （例如：HOME, ZLOCAL). If not provided, SAP will set a default (typically ZLOCAL for local packages).
- `super_package` （字符串，必填） - Super package (parent package) name （例如：ZOK_PACKAGE). Required.
- `transport_layer` （字符串，可选） - Transport layer （例如：ZDEV). Required for transportable packages.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletepackagelow-低级-package"></a>
#### DeletePackageLow （低级 / Package)
**描述：** [low级】 Delete an ABAP 包 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/package/low/handleDeletePackage.ts`

**参数：**
- `connection_config` （对象，可选） - Optional SAP connection config to create a fresh connection for deletion. Useful when the existing connection config is unavailable.
- `force_new_connection` （布尔值，可选） - Force creation of a new connection (bypass cache). Useful when package was locked/unlocked and needs to be deleted in a fresh session. Default: false.
- `package_name` （字符串，必填） - 包名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockpackagelow-低级-package"></a>
#### LockPackageLow （低级 / Package)
**描述：** [low级】 Lock an ABAP 包 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id. Requires super_package.

**来源：** `src/handlers/package/low/handleLockPackage.ts`

**参数：**
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_TEST_0002).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `super_package` （字符串，必填） - Super package (parent package) name （例如：ZOK_PACKAGE). Required.

---

<a id="unlockpackagelow-低级-package"></a>
#### UnlockPackageLow （低级 / Package)
**描述：** [low级】 Unlock an ABAP 包 after modification. Requires lock handle from LockObject and superPackage. - must use the same session_id and lock_handle from LockObject.

**来源：** `src/handlers/package/low/handleUnlockPackage.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockObject operation
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_TEST_0002). Package must already exist.
- `session_id` （字符串，必填） - Session ID from LockObject operation. Must be the same as used in LockObject.
- `session_state` （对象，可选） - Session state from LockObject (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `super_package` （字符串，必填） - Super package (parent package) name. Required for package operations.

---

<a id="updatepackagelow-低级-package"></a>
#### UpdatePackageLow （低级 / Package)
**描述：** [low级】 Update 描述 of an existing ABAP 包. Requires lock handle from LockObject and superPackage. - use UpdatePackageSource for full workflow with lock/unlock.

**来源：** `src/handlers/package/low/handleUpdatePackage.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_TEST_0002). Package must already exist.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `super_package` （字符串，必填） - Super package (parent package) name. Required for package operations.
- `updated_描述` （字符串，必填） - New 描述 for the package.

---

<a id="validatepackagelow-低级-package"></a>
#### ValidatePackageLow （低级 / Package)
**描述：** [low级】 Validate an ABAP 包 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/package/low/handleValidatePackage.ts`

**参数：**
- `package_name` （字符串，必填） - 包名称 to validate （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `super_package` （字符串，必填） - Parent (super) 包名称. The new package will be created under this package.

---

<a id="低级-program"></a>
### 低级 / 程序

<a id="activateprogramlow-低级-program"></a>
#### ActivateProgramLow （低级 / Program)
**描述：** [low级】 Activate an ABAP 程序. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/program/low/handleActivateProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="checkprogramlow-低级-program"></a>
#### CheckProgramLow （低级 / Program)
**描述：** [low级】 Perform syntax check on an ABAP 程序. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/program/low/handleCheckProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="createprogramlow-低级-program"></a>
#### CreateProgramLow （低级 / Program)
**描述：** [low级】 Create a new ABAP 程序. - use CreateProgram (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/program/low/handleCreateProgram.ts`

**参数：**
- `application` (string, optional (default: *').)) - Application area (optional, default: 
- `描述` （字符串，必填） - Program 描述.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `program_name` （字符串，必填） - 程序名称 （例如：Z_TEST_PROGRAM). Must follow SAP naming conventions.
- `program_type` （字符串，可选） - Program type: 
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deleteprogramlow-低级-program"></a>
#### DeleteProgramLow （低级 / Program)
**描述：** [low级】 Delete an ABAP 程序 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/program/low/handleDeleteProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockprogramlow-低级-program"></a>
#### LockProgramLow （低级 / Program)
**描述：** [low级】 Lock an ABAP 程序 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/program/low/handleLockProgram.ts`

**参数：**
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="unlockprogramlow-低级-program"></a>
#### UnlockProgramLow （低级 / Program)
**描述：** [low级】 Unlock an ABAP 程序 after modification. Must use the same session_id and lock_handle from LockProgram operation.

**来源：** `src/handlers/program/low/handleUnlockProgram.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockProgram operation.
- `program_name` （字符串，必填） - 程序名称 （例如：Z_MY_PROGRAM).
- `session_id` （字符串，必填） - Session ID from LockProgram operation. Must be the same as used in LockProgram.
- `session_state` （对象，可选） - Session state from LockProgram (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="updateprogramlow-低级-program"></a>
#### UpdateProgramLow （低级 / Program)
**描述：** [low级】 Update 源代码 of an existing ABAP 程序. Requires lock handle from LockObject. - use UpdateProgram (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/program/low/handleUpdateProgram.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `program_name` （字符串，必填） - 程序名称 （例如：Z_TEST_PROGRAM). Program must already exist.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `source_code` （字符串，必填） - Complete ABAP 程序 源代码.

---

<a id="validateprogramlow-低级-program"></a>
#### ValidateProgramLow （低级 / Program)
**描述：** [low级】 Validate an ABAP 程序 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/program/low/handleValidateProgram.ts`

**参数：**
- `描述` （字符串，必填） - Program 描述. Required for validation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `program_name` （字符串，必填） - 程序名称 to validate （例如：Z_MY_PROGRAM).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="低级-structure"></a>
### 低级 / 结构体

<a id="activatestructurelow-低级-structure"></a>
#### ActivateStructureLow （低级 / Structure)
**描述：** [low级】 Activate an ABAP 结构体. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/structure/low/handleActivateStructure.ts`

**参数：**
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 （例如：ZST_MY_STRUCTURE).

---

<a id="checkstructurelow-低级-structure"></a>
#### CheckStructureLow （低级 / Structure)
**描述：** [low级】 Perform syntax check on an ABAP 结构体. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session. If ddl_code is provided, validates new/unsaved code (will be base64 encoded in request).

**来源：** `src/handlers/structure/low/handleCheckStructure.ts`

**参数：**
- `ddl_code` （字符串，可选） - Optional DDL 源代码 to validate (for checking new/unsaved code). If provided, code will be base64 encoded and sent in check request body.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_PROGRAM).
- `version` （字符串，可选） - Version to check: 

---

<a id="createstructurelow-低级-structure"></a>
#### CreateStructureLow （低级 / Structure)
**描述：** [low级】 Create a new ABAP 结构体. - use CreateStructure (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/structure/low/handleCreateStructure.ts`

**参数：**
- `application` (string, optional (default: *').)) - Application area (optional, default: 
- `描述` （字符串，必填） - Structure 描述.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_TEST_PROGRAM). Must follow SAP naming conventions.
- `structure_type` （字符串，可选） - Structure type: 
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletestructurelow-低级-structure"></a>
#### DeleteStructureLow （低级 / Structure)
**描述：** [low级】 Delete an ABAP 结构体 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/structure/low/handleDeleteStructure.ts`

**参数：**
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="lockstructurelow-低级-structure"></a>
#### LockStructureLow （低级 / Structure)
**描述：** [low级】 Lock an ABAP 结构体 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/structure/low/handleLockStructure.ts`

**参数：**
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_PROGRAM).

---

<a id="unlockstructurelow-低级-structure"></a>
#### UnlockStructureLow （低级 / Structure)
**描述：** [low级】 Unlock an ABAP 结构体 after modification. Must use the same session_id and lock_handle from LockStructure operation.

**来源：** `src/handlers/structure/low/handleUnlockStructure.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockStructure operation.
- `session_id` （字符串，必填） - Session ID from LockStructure operation. Must be the same as used in LockStructure.
- `session_state` （对象，可选） - Session state from LockStructure (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 （例如：Z_MY_PROGRAM).

---

<a id="updatestructurelow-低级-structure"></a>
#### UpdateStructureLow （低级 / Structure)
**描述：** [low级】 Update DDL 源代码 of an existing ABAP 结构体. Requires lock handle from LockObject. - use UpdateStructureSource for full workflow with lock/unlock.

**来源：** `src/handlers/structure/low/handleUpdateStructure.ts`

**参数：**
- `ddl_code` （字符串，必填） - Complete DDL 源代码 for the structure definition.
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 （例如：ZZ_S_TEST_001). Structure must already exist.

---

<a id="validatestructurelow-低级-structure"></a>
#### ValidateStructureLow （低级 / Structure)
**描述：** [low级】 Validate an ABAP 结构体 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/structure/low/handleValidateStructure.ts`

**参数：**
- `描述` （字符串，必填） - Structure 描述. Required for validation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `structure_name` （字符串，必填） - 结构体名称 to validate （例如：Z_MY_PROGRAM).

---

<a id="低级-system"></a>
### 低级 / System

<a id="getnodestructurelow-低级-system"></a>
#### GetNodeStructureLow （低级 / System)
**描述：** [low级】 Fetch node structure from ADT repository. Used for object tree navigation and structure discovery. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/system/low/handleGetNodeStructure.ts`

**参数：**
- `node_id` (string, optional (default: 0000" for root). Use to fetch child nodes.)) - Optional node ID (default: 
- `parent_name` （字符串，必填） - Parent 对象名称
- `parent_type` （字符串，必填） - Parent 对象类型 （例如：
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `with_short_描述s` （布尔值，可选，默认值：） - Include short 描述s in response

---

<a id="getobjectstructurelow-低级-system"></a>
#### GetObjectStructureLow （低级 / System)
**描述：** [low级】 Retrieve ADT object structure as compact JSON tree. Returns XML response with object structure tree. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/system/low/handleGetObjectStructure.ts`

**参数：**
- `object_name` （字符串，必填） - 对象名称 （例如：
- `object_type（对象类型）` （字符串，必填） - 对象类型 （例如：
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.

---

<a id="getvirtualfolderslow-低级-system"></a>
#### GetVirtualFoldersLow （低级 / System)
**描述：** [low级】 Retrieve hierarchical virtual folder contents from ADT information system. Used for browsing ABAP objects by package, group, type, etc.

**来源：** `src/handlers/system/low/handleGetVirtualFolders.ts`

**参数：**
- `facet_order` (array, optional (default: ['package)) - Order of facets in response （例如：[
- `ignore_short_描述s` （布尔值，可选，默认值：） - Ignore short 描述s in response
- `object_search_pattern` （字符串，可选，默认值：） - Object search pattern （例如：
- `preselection` （数组，可选） - Optional preselection filters (facet-value pairs for filtering)
- `with_versions` （布尔值，可选，默认值：） - Include version information in response

---

<a id="低级-table"></a>
### 低级 / 表

<a id="activatetablelow-低级-table"></a>
#### ActivateTableLow （低级 / Table)
**描述：** [low级】 Activate an ABAP 表. Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/table/low/handleActivateTable.ts`

**参数：**
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 （例如：ZTB_MY_TABLE).

---

<a id="checktablelow-低级-table"></a>
#### CheckTableLow （低级 / Table)
**描述：** [low级】 Perform syntax check on an ABAP 表. Returns syntax errors, warnings, and messages. Requires session_id for stateful operations. Can use session_id and session_state from GetSession to maintain the same session. If ddl_code is provided, validates new/unsaved code (will be base64 encoded in request).

**来源：** `src/handlers/table/low/handleCheckTable.ts`

**参数：**
- `ddl_code` （字符串，可选） - Optional DDL 源代码 to validate (for checking new/unsaved code). If provided, code will be base64 encoded and sent in check request body.
- `reporter` （字符串，可选） - Check reporter: 
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_TABLE)
- `version` （字符串，可选） - Version to check: 

---

<a id="createtablelow-低级-table"></a>
#### CreateTableLow （低级 / Table)
**描述：** [low级】 Create a new ABAP 表. - use CreateTable (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/table/low/handleCreateTable.ts`

**参数：**
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 （例如：ZT_TEST_001). Must follow SAP naming conventions.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.

---

<a id="deletetablelow-低级-table"></a>
#### DeleteTableLow （低级 / Table)
**描述：** [low级】 Delete an ABAP 表 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/table/low/handleDeleteTable.ts`

**参数：**
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_PROGRAM).
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).

---

<a id="locktablelow-低级-table"></a>
#### LockTableLow （低级 / Table)
**描述：** [low级】 Lock an ABAP 表 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/table/low/handleLockTable.ts`

**参数：**
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_PROGRAM).

---

<a id="unlocktablelow-低级-table"></a>
#### UnlockTableLow （低级 / Table)
**描述：** [low级】 Unlock an ABAP 表 after modification. Must use the same session_id and lock_handle from LockTable operation.

**来源：** `src/handlers/table/low/handleUnlockTable.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockTable operation.
- `session_id` （字符串，必填） - Session ID from LockTable operation. Must be the same as used in LockTable.
- `session_state` （对象，可选） - Session state from LockTable (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 （例如：Z_MY_PROGRAM).

---

<a id="updatetablelow-低级-table"></a>
#### UpdateTableLow （低级 / Table)
**描述：** [low级】 Update DDL 源代码 of an existing ABAP 表. Requires lock handle from LockObject. - use CreateTable for full workflow with lock/unlock.

**来源：** `src/handlers/table/low/handleUpdateTable.ts`

**参数：**
- `ddl_code` （字符串，必填） - Complete DDL 源代码 for the table definition.
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 （例如：ZOK_T_TEST_0001). Table must already exist.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Optional if object is local or already in transport.

---

<a id="validatetablelow-低级-table"></a>
#### ValidateTableLow （低级 / Table)
**描述：** [low级】 Validate an ABAP 表 name before creation. Checks if the name is valid and available. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/table/low/handleValidateTable.ts`

**参数：**
- `描述` （字符串，必填） - Table 描述. Required for validation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `table_name` （字符串，必填） - 表名称 to validate （例如：Z_MY_TABLE)

---

<a id="低级-transport"></a>
### 低级 / 传输请求

<a id="createtransportlow-低级-transport"></a>
#### CreateTransportLow （低级 / Transport)
**描述：** [low级】 Create a new ABAP transport request.

**来源：** `src/handlers/transport/low/handleCreateTransport.ts`

**参数：**
- `描述` （字符串，必填） - 传输请求 描述.
- `transport_type` (string, optional (default: workbench').)) - Transport type: 

---

<a id="低级-view"></a>
### 低级 / 视图

<a id="activateviewlow-低级-view"></a>
#### ActivateViewLow （低级 / View)
**描述：** [low级】 Activate an ABAP 视图 (CDS view). Returns activation status and any warnings/errors. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/view/low/handleActivateView.ts`

**参数：**
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `view_name` （字符串，必填） - 视图名称 （例如：ZVW_MY_VIEW).

---

<a id="checkviewlow-低级-view"></a>
#### CheckViewLow （低级 / View)
**描述：** [low级】 Perform syntax check on an ABAP 视图. Returns syntax errors, warnings, and messages. Can use session_id and session_state from GetSession to maintain the same session. If ddl_source is provided, validates new/unsaved code (will be base64 encoded in request).

**来源：** `src/handlers/view/low/handleCheckView.ts`

**参数：**
- `ddl_source` （字符串，可选） - Optional DDL 源代码 to validate (for checking new/unsaved code). If provided, code will be base64 encoded and sent in check request body.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `version` （字符串，可选） - Version to check: 
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_PROGRAM).

---

<a id="createviewlow-低级-view"></a>
#### CreateViewLow （低级 / View)
**描述：** [low级】 Create a new ABAP 视图. - use CreateView (高级) for full workflow with validation, lock, update, check, unlock, and activate.

**来源：** `src/handlers/view/low/handleCreateView.ts`

**参数：**
- `application` (string, optional (default: *').)) - Application area (optional, default: 
- `描述` （字符串，必填） - View 描述.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects).
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable packages.
- `view_name` （字符串，必填） - 视图名称 （例如：Z_TEST_PROGRAM). Must follow SAP naming conventions.
- `view_type` （字符串，可选） - View type: 

---

<a id="deleteviewlow-低级-view"></a>
#### DeleteViewLow （低级 / View)
**描述：** [low级】 Delete an ABAP 视图 from the SAP 系统 via ADT deletion API. 传输请求 optional for $TMP objects.

**来源：** `src/handlers/view/low/handleDeleteView.ts`

**参数：**
- `transport_request` （字符串，可选） - 传输请求 number （例如：E19K905635). Required for transportable objects. Optional for local objects ($TMP).
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_PROGRAM).

---

<a id="lockviewlow-低级-view"></a>
#### LockViewLow （低级 / View)
**描述：** [low级】 Lock an ABAP 视图 for modification. Returns lock handle that must be used in subsequent update/unlock operations with the same session_id.

**来源：** `src/handlers/view/low/handleLockView.ts`

**参数：**
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_PROGRAM).

---

<a id="unlockviewlow-低级-view"></a>
#### UnlockViewLow （低级 / View)
**描述：** [low级】 Unlock an ABAP 视图 after modification. Must use the same session_id and lock_handle from LockView operation.

**来源：** `src/handlers/view/low/handleUnlockView.ts`

**参数：**
- `lock_handle` （字符串，必填） - Lock handle from LockView operation.
- `session_id` （字符串，必填） - Session ID from LockView operation. Must be the same as used in LockView.
- `session_state` （对象，可选） - Session state from LockView (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `view_name` （字符串，必填） - 视图名称 （例如：Z_MY_PROGRAM).

---

<a id="updateviewlow-低级-view"></a>
#### UpdateViewLow （低级 / View)
**描述：** [low级】 Update DDL 源代码 of an existing CDS View or Classic View. Requires lock handle from LockObject. - use UpdateView (高级) for full workflow with lock/unlock/activate.

**来源：** `src/handlers/view/low/handleUpdateView.ts`

**参数：**
- `ddl_source` （字符串，必填） - Complete DDL 源代码. CDS: include @AbapCatalog.sqlViewName and other annotations. Classic: plain 
- `lock_handle` （字符串，必填） - Lock handle from LockObject. Required for update operation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `view_name` （字符串，必填） - 视图名称 （例如：ZOK_R_TEST_0002). View must already exist.

---

<a id="validateviewlow-低级-view"></a>
#### ValidateViewLow （低级 / View)
**描述：** [low级】 Validate an ABAP 视图 name before creation. Checks if the name is valid and available. Returns validation result with success status and message. Can use session_id and session_state from GetSession to maintain the same session.

**来源：** `src/handlers/view/low/handleValidateView.ts`

**参数：**
- `描述` （字符串，必填） - View 描述. Required for validation.
- `package_name` （字符串，必填） - 包名称 （例如：ZOK_LOCAL, $TMP for local objects). Required for validation.
- `session_id` （字符串，可选） - Session ID from GetSession. If not provided, a new session will be created.
- `session_state` （对象，可选） - Session state from GetSession (cookies, csrf_token, cookie_store). Required if session_id is provided.
- `view_name` （字符串，必填） - 视图名称 to validate （例如：Z_MY_PROGRAM).

---

*Last updated: 2026-03-14*
