import {
  TOOL_DEFINITION as CreateClass_Tool,
  handleCreateClass,
} from '../../../handlers/class/high/handleCreateClass';
import {
  TOOL_DEFINITION as DeleteClass_Tool,
  handleDeleteClass,
} from '../../../handlers/class/high/handleDeleteClass';
import {
  TOOL_DEFINITION as DeleteLocalDefinitions_Tool,
  handleDeleteLocalDefinitions,
} from '../../../handlers/class/high/handleDeleteLocalDefinitions';
import {
  TOOL_DEFINITION as DeleteLocalMacros_Tool,
  handleDeleteLocalMacros,
} from '../../../handlers/class/high/handleDeleteLocalMacros';
import {
  TOOL_DEFINITION as DeleteLocalTestClass_Tool,
  handleDeleteLocalTestClass,
} from '../../../handlers/class/high/handleDeleteLocalTestClass';
import {
  TOOL_DEFINITION as DeleteLocalTypes_Tool,
  handleDeleteLocalTypes,
} from '../../../handlers/class/high/handleDeleteLocalTypes';
import {
  TOOL_DEFINITION as GetClass_Tool,
  handleGetClass,
} from '../../../handlers/class/high/handleGetClass';
import {
  TOOL_DEFINITION as GetLocalDefinitions_Tool,
  handleGetLocalDefinitions,
} from '../../../handlers/class/high/handleGetLocalDefinitions';
import {
  TOOL_DEFINITION as GetLocalMacros_Tool,
  handleGetLocalMacros,
} from '../../../handlers/class/high/handleGetLocalMacros';
import {
  TOOL_DEFINITION as GetLocalTestClass_Tool,
  handleGetLocalTestClass,
} from '../../../handlers/class/high/handleGetLocalTestClass';
import {
  TOOL_DEFINITION as GetLocalTypes_Tool,
  handleGetLocalTypes,
} from '../../../handlers/class/high/handleGetLocalTypes';
import {
  handleUpdateClass as handleUpdateClassHigh,
  TOOL_DEFINITION as UpdateClassHigh_Tool,
} from '../../../handlers/class/high/handleUpdateClass';
import {
  handleUpdateLocalDefinitions,
  TOOL_DEFINITION as UpdateLocalDefinitions_Tool,
} from '../../../handlers/class/high/handleUpdateLocalDefinitions';
import {
  handleUpdateLocalMacros,
  TOOL_DEFINITION as UpdateLocalMacros_Tool,
} from '../../../handlers/class/high/handleUpdateLocalMacros';
import {
  handleUpdateLocalTestClass,
  TOOL_DEFINITION as UpdateLocalTestClass_Tool,
} from '../../../handlers/class/high/handleUpdateLocalTestClass';
import {
  handleUpdateLocalTypes,
  TOOL_DEFINITION as UpdateLocalTypes_Tool,
} from '../../../handlers/class/high/handleUpdateLocalTypes';
import {
  TOOL_DEFINITION as CreateDataElement_Tool,
  handleCreateDataElement,
} from '../../../handlers/data_element/high/handleCreateDataElement';
import {
  TOOL_DEFINITION as DeleteDataElement_Tool,
  handleDeleteDataElement,
} from '../../../handlers/data_element/high/handleDeleteDataElement';
import {
  TOOL_DEFINITION as GetDataElement_Tool,
  handleGetDataElement,
} from '../../../handlers/data_element/high/handleGetDataElement';
import {
  handleUpdateDataElement as handleUpdateDataElementHigh,
  TOOL_DEFINITION as UpdateDataElementHigh_Tool,
} from '../../../handlers/data_element/high/handleUpdateDataElement';
import {
  TOOL_DEFINITION as CreateDdlx_Tool,
  handleCreateMetadataExtension,
} from '../../../handlers/ddlx/high/handleCreateMetadataExtension';
import {
  handleUpdateMetadataExtension as handleUpdateMetadataExtensionHigh,
  TOOL_DEFINITION as UpdateDdlx_Tool,
} from '../../../handlers/ddlx/high/handleUpdateMetadataExtension';
import {
  TOOL_DEFINITION as CreateDomain_Tool,
  handleCreateDomain,
} from '../../../handlers/domain/high/handleCreateDomain';
import {
  TOOL_DEFINITION as DeleteDomain_Tool,
  handleDeleteDomain,
} from '../../../handlers/domain/high/handleDeleteDomain';
import {
  TOOL_DEFINITION as GetDomain_Tool,
  handleGetDomain,
} from '../../../handlers/domain/high/handleGetDomain';
import {
  handleUpdateDomain as handleUpdateDomainHigh,
  TOOL_DEFINITION as UpdateDomainHigh_Tool,
} from '../../../handlers/domain/high/handleUpdateDomain';
import {
  TOOL_DEFINITION as CreateFunctionGroup_Tool,
  handleCreateFunctionGroup,
} from '../../../handlers/function/high/handleCreateFunctionGroup';
import {
  TOOL_DEFINITION as CreateFunctionModule_Tool,
  handleCreateFunctionModule,
} from '../../../handlers/function/high/handleCreateFunctionModule';
import {
  handleUpdateFunctionGroup,
  TOOL_DEFINITION as UpdateFunctionGroup_Tool,
} from '../../../handlers/function/high/handleUpdateFunctionGroup';
import {
  handleUpdateFunctionModule as handleUpdateFunctionModuleHigh,
  TOOL_DEFINITION as UpdateFunctionModuleHigh_Tool,
} from '../../../handlers/function/high/handleUpdateFunctionModule';
import {
  TOOL_DEFINITION as DeleteFunctionGroup_Tool,
  handleDeleteFunctionGroup,
} from '../../../handlers/function_group/high/handleDeleteFunctionGroup';
import {
  TOOL_DEFINITION as GetFunctionGroup_Tool,
  handleGetFunctionGroup,
} from '../../../handlers/function_group/high/handleGetFunctionGroup';
import {
  TOOL_DEFINITION as DeleteFunctionModule_Tool,
  handleDeleteFunctionModule,
} from '../../../handlers/function_module/high/handleDeleteFunctionModule';
import {
  TOOL_DEFINITION as GetFunctionModule_Tool,
  handleGetFunctionModule,
} from '../../../handlers/function_module/high/handleGetFunctionModule';
import {
  TOOL_DEFINITION as CreateInterface_Tool,
  handleCreateInterface,
} from '../../../handlers/interface/high/handleCreateInterface';
import {
  TOOL_DEFINITION as DeleteInterface_Tool,
  handleDeleteInterface,
} from '../../../handlers/interface/high/handleDeleteInterface';
import {
  TOOL_DEFINITION as GetInterface_Tool,
  handleGetInterface,
} from '../../../handlers/interface/high/handleGetInterface';
import {
  handleUpdateInterface as handleUpdateInterfaceHigh,
  TOOL_DEFINITION as UpdateInterfaceHigh_Tool,
} from '../../../handlers/interface/high/handleUpdateInterface';
import {
  TOOL_DEFINITION as DeleteMetadataExtension_Tool,
  handleDeleteMetadataExtension,
} from '../../../handlers/metadata_extension/high/handleDeleteMetadataExtension';
import {
  TOOL_DEFINITION as GetMetadataExtension_Tool,
  handleGetMetadataExtension,
} from '../../../handlers/metadata_extension/high/handleGetMetadataExtension';
// Import high-level handlers
// Import TOOL_DEFINITION from handlers
import {
  TOOL_DEFINITION as CreatePackage_Tool,
  handleCreatePackage,
} from '../../../handlers/package/high/handleCreatePackage';
import {
  TOOL_DEFINITION as GetPackage_Tool,
  handleGetPackage,
} from '../../../handlers/package/high/handleGetPackage';
import {
  TOOL_DEFINITION as CreateProgram_Tool,
  handleCreateProgram,
} from '../../../handlers/program/high/handleCreateProgram';
import {
  TOOL_DEFINITION as DeleteProgram_Tool,
  handleDeleteProgram,
} from '../../../handlers/program/high/handleDeleteProgram';
import {
  TOOL_DEFINITION as GetProgram_Tool,
  handleGetProgram,
} from '../../../handlers/program/high/handleGetProgram';
import {
  handleUpdateProgram as handleUpdateProgramHigh,
  TOOL_DEFINITION as UpdateProgramHigh_Tool,
} from '../../../handlers/program/high/handleUpdateProgram';

import {
  TOOL_DEFINITION as CreateStructure_Tool,
  handleCreateStructure,
} from '../../../handlers/structure/high/handleCreateStructure';
import {
  TOOL_DEFINITION as DeleteStructure_Tool,
  handleDeleteStructure,
} from '../../../handlers/structure/high/handleDeleteStructure';
import {
  TOOL_DEFINITION as GetStructure_Tool,
  handleGetStructure,
} from '../../../handlers/structure/high/handleGetStructure';
import {
  handleUpdateStructure as handleUpdateStructureHigh,
  TOOL_DEFINITION as UpdateStructureHigh_Tool,
} from '../../../handlers/structure/high/handleUpdateStructure';
import {
  TOOL_DEFINITION as CreateTable_Tool,
  handleCreateTable,
} from '../../../handlers/table/high/handleCreateTable';
import {
  TOOL_DEFINITION as DeleteTable_Tool,
  handleDeleteTable,
} from '../../../handlers/table/high/handleDeleteTable';
import {
  TOOL_DEFINITION as GetTable_Tool,
  handleGetTable,
} from '../../../handlers/table/high/handleGetTable';
import {
  handleUpdateTable as handleUpdateTableHigh,
  TOOL_DEFINITION as UpdateTableHigh_Tool,
} from '../../../handlers/table/high/handleUpdateTable';
import {
  TOOL_DEFINITION as CreateTransport_Tool,
  handleCreateTransport,
} from '../../../handlers/transport/high/handleCreateTransport';

import {
  TOOL_DEFINITION as CreateView_Tool,
  handleCreateView,
} from '../../../handlers/view/high/handleCreateView';
import {
  TOOL_DEFINITION as DeleteView_Tool,
  handleDeleteView,
} from '../../../handlers/view/high/handleDeleteView';
import {
  TOOL_DEFINITION as GetView_Tool,
  handleGetView,
} from '../../../handlers/view/high/handleGetView';
import {
  handleUpdateView as handleUpdateViewHigh,
  TOOL_DEFINITION as UpdateViewHigh_Tool,
} from '../../../handlers/view/high/handleUpdateView';
import { BaseHandlerGroup } from '../base/BaseHandlerGroup.js';
import type { HandlerEntry } from '../interfaces.js';

/**
 * Handler group for all high-level handlers
 * Contains handlers that perform CRUD operations using high-level APIs
 */
export class HighLevelHandlersGroup extends BaseHandlerGroup {
  protected groupName = 'HighLevelHandlers';

  /**
   * Gets all high-level handler entries
   */
  getHandlers(): HandlerEntry[] {
    const withContext = <TArgs, TResult>(
      handler: (context: typeof this.context, args: TArgs) => TResult,
    ) => {
      return (args: unknown) => handler(this.context, args as TArgs);
    };

    return [
      {
        toolDefinition: CreatePackage_Tool,
        handler: withContext(handleCreatePackage),
      },
      {
        toolDefinition: GetPackage_Tool,
        handler: withContext(handleGetPackage),
      },
      {
        toolDefinition: CreateDomain_Tool,
        handler: withContext(handleCreateDomain),
      },
      {
        toolDefinition: GetDomain_Tool,
        handler: withContext(handleGetDomain),
      },
      {
        toolDefinition: UpdateDomainHigh_Tool,
        handler: withContext(handleUpdateDomainHigh),
      },
      {
        toolDefinition: DeleteDomain_Tool,
        handler: withContext(handleDeleteDomain),
      },
      {
        toolDefinition: CreateDataElement_Tool,
        handler: withContext(handleCreateDataElement),
      },
      {
        toolDefinition: GetDataElement_Tool,
        handler: withContext(handleGetDataElement),
      },
      {
        toolDefinition: UpdateDataElementHigh_Tool,
        handler: withContext(handleUpdateDataElementHigh),
      },
      {
        toolDefinition: DeleteDataElement_Tool,
        handler: withContext(handleDeleteDataElement),
      },
      {
        toolDefinition: CreateTransport_Tool,
        handler: withContext(handleCreateTransport),
      },
      {
        toolDefinition: CreateTable_Tool,
        handler: withContext(handleCreateTable),
      },
      {
        toolDefinition: GetTable_Tool,
        handler: withContext(handleGetTable),
      },
      {
        toolDefinition: UpdateTableHigh_Tool,
        handler: withContext(handleUpdateTableHigh),
      },
      {
        toolDefinition: DeleteTable_Tool,
        handler: withContext(handleDeleteTable),
      },
      {
        toolDefinition: CreateStructure_Tool,
        handler: withContext(handleCreateStructure),
      },
      {
        toolDefinition: GetStructure_Tool,
        handler: withContext(handleGetStructure),
      },
      {
        toolDefinition: UpdateStructureHigh_Tool,
        handler: withContext(handleUpdateStructureHigh),
      },
      {
        toolDefinition: DeleteStructure_Tool,
        handler: withContext(handleDeleteStructure),
      },
      {
        toolDefinition: CreateView_Tool,
        handler: withContext(handleCreateView),
      },
      {
        toolDefinition: GetView_Tool,
        handler: withContext(handleGetView),
      },
      {
        toolDefinition: UpdateViewHigh_Tool,
        handler: withContext(handleUpdateViewHigh),
      },
      {
        toolDefinition: DeleteView_Tool,
        handler: withContext(handleDeleteView),
      },

      {
        toolDefinition: GetClass_Tool,
        handler: withContext(handleGetClass),
      },
      {
        toolDefinition: CreateClass_Tool,
        handler: withContext(handleCreateClass),
      },
      {
        toolDefinition: UpdateClassHigh_Tool,
        handler: withContext(handleUpdateClassHigh),
      },
      {
        toolDefinition: DeleteClass_Tool,
        handler: withContext(handleDeleteClass),
      },

      {
        toolDefinition: GetLocalTestClass_Tool,
        handler: withContext(handleGetLocalTestClass),
      },
      {
        toolDefinition: UpdateLocalTestClass_Tool,
        handler: withContext(handleUpdateLocalTestClass),
      },
      {
        toolDefinition: DeleteLocalTestClass_Tool,
        handler: withContext(handleDeleteLocalTestClass),
      },
      {
        toolDefinition: GetLocalTypes_Tool,
        handler: withContext(handleGetLocalTypes),
      },
      {
        toolDefinition: UpdateLocalTypes_Tool,
        handler: withContext(handleUpdateLocalTypes),
      },
      {
        toolDefinition: DeleteLocalTypes_Tool,
        handler: withContext(handleDeleteLocalTypes),
      },
      {
        toolDefinition: GetLocalDefinitions_Tool,
        handler: withContext(handleGetLocalDefinitions),
      },
      {
        toolDefinition: UpdateLocalDefinitions_Tool,
        handler: withContext(handleUpdateLocalDefinitions),
      },
      {
        toolDefinition: DeleteLocalDefinitions_Tool,
        handler: withContext(handleDeleteLocalDefinitions),
      },
      {
        toolDefinition: GetLocalMacros_Tool,
        handler: withContext(handleGetLocalMacros),
      },
      {
        toolDefinition: UpdateLocalMacros_Tool,
        handler: withContext(handleUpdateLocalMacros),
      },
      {
        toolDefinition: DeleteLocalMacros_Tool,
        handler: withContext(handleDeleteLocalMacros),
      },
      {
        toolDefinition: CreateProgram_Tool,
        handler: withContext(handleCreateProgram),
      },
      {
        toolDefinition: GetProgram_Tool,
        handler: withContext(handleGetProgram),
      },
      {
        toolDefinition: UpdateProgramHigh_Tool,
        handler: withContext(handleUpdateProgramHigh),
      },
      {
        toolDefinition: DeleteProgram_Tool,
        handler: withContext(handleDeleteProgram),
      },
      {
        toolDefinition: CreateInterface_Tool,
        handler: withContext(handleCreateInterface),
      },
      {
        toolDefinition: GetInterface_Tool,
        handler: withContext(handleGetInterface),
      },
      {
        toolDefinition: UpdateInterfaceHigh_Tool,
        handler: withContext(handleUpdateInterfaceHigh),
      },
      {
        toolDefinition: DeleteInterface_Tool,
        handler: withContext(handleDeleteInterface),
      },
      {
        toolDefinition: CreateFunctionGroup_Tool,
        handler: withContext(handleCreateFunctionGroup),
      },
      {
        toolDefinition: GetFunctionGroup_Tool,
        handler: withContext(handleGetFunctionGroup),
      },
      {
        toolDefinition: UpdateFunctionGroup_Tool,
        handler: withContext(handleUpdateFunctionGroup),
      },
      {
        toolDefinition: DeleteFunctionGroup_Tool,
        handler: withContext(handleDeleteFunctionGroup),
      },
      {
        toolDefinition: CreateFunctionModule_Tool,
        handler: withContext(handleCreateFunctionModule),
      },
      {
        toolDefinition: GetFunctionModule_Tool,
        handler: withContext(handleGetFunctionModule),
      },
      {
        toolDefinition: UpdateFunctionModuleHigh_Tool,
        handler: withContext(handleUpdateFunctionModuleHigh),
      },
      {
        toolDefinition: DeleteFunctionModule_Tool,
        handler: withContext(handleDeleteFunctionModule),
      },

      {
        toolDefinition: CreateDdlx_Tool,
        handler: withContext(handleCreateMetadataExtension),
      },
      {
        toolDefinition: GetMetadataExtension_Tool,
        handler: withContext(handleGetMetadataExtension),
      },
      {
        toolDefinition: UpdateDdlx_Tool,
        handler: withContext(handleUpdateMetadataExtensionHigh),
      },
      {
        toolDefinition: DeleteMetadataExtension_Tool,
        handler: withContext(handleDeleteMetadataExtension),
      },
    ];
  }
}
