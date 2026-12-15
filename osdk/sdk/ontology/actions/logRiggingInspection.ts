import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRiggingInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionResult: {
      displayName: 'InspectionResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    riggingLogId: {
      displayName: 'RiggingLogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * The load-inspection robot records a pre-lift rigging inspection result and defect count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionResult: ActionParam.PrimitiveType<'string'>;

    readonly inspectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly riggingLogId: ActionParam.PrimitiveType<'string'>;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The load-inspection robot records a pre-lift rigging inspection result and defect count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRiggingInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRiggingInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The load-inspection robot records a pre-lift rigging inspection result and defect count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionResult
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} riggingLogId
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRiggingInspection extends ActionDefinition<logRiggingInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRiggingInspection';
    description: 'The load-inspection robot records a pre-lift rigging inspection result and defect count.';
    displayName: 'Log Rigging Inspection';
    modifiedEntities: {
      RiggingLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: logRiggingInspection.ParamsDefinition;
    rid: 'ri.action.log-rigging-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-rigging-inspection';

    signatures: logRiggingInspection.Signatures;
  };
  apiName: 'logRiggingInspection';
  type: 'action';
  unsanitizedApiName: 'log-rigging-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRiggingInspection: logRiggingInspection = {
  apiName: 'logRiggingInspection',
  type: 'action',
  unsanitizedApiName: 'log-rigging-inspection',
  osdkMetadata: $osdkMetadata,
};
