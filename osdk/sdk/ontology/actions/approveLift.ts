import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveLift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditEntryId: {
      displayName: 'AuditEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    craneCapacityKg: {
      displayName: 'CraneCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governorPolicyId: {
      displayName: 'GovernorPolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    liftRecordId: {
      displayName: 'LiftRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    liftTimestamp: {
      displayName: 'LiftTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    loadWeightKg: {
      displayName: 'LoadWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operatorCredentialId: {
      displayName: 'OperatorCredentialId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riggingLogId: {
      displayName: 'RiggingLogId';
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
   * A human operator or the governor approves a proposed lift that meets all safety thresholds.
   */
  export interface Params {
    readonly auditEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly craneCapacityKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governorPolicyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly liftRecordId: ActionParam.PrimitiveType<'string'>;

    readonly liftTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loadWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly operatorCredentialId?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly riggingLogId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * A human operator or the governor approves a proposed lift that meets all safety thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveLift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveLift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * A human operator or the governor approves a proposed lift that meets all safety thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditEntryId]
 * @param {ActionParam.PrimitiveType<"double">} craneCapacityKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [governorPolicyId]
 * @param {ActionParam.PrimitiveType<"string">} liftRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [liftTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} loadWeightKg
 * @param {ActionParam.PrimitiveType<"string">} [operatorCredentialId]
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} [riggingLogId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveLift extends ActionDefinition<approveLift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveLift';
    description: 'A human operator or the governor approves a proposed lift that meets all safety thresholds.';
    displayName: 'Approve Lift';
    modifiedEntities: {
      LiftRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveLift.ParamsDefinition;
    rid: 'ri.action.approve-lift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-lift';

    signatures: approveLift.Signatures;
  };
  apiName: 'approveLift';
  type: 'action';
  unsanitizedApiName: 'approve-lift';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveLift: approveLift = {
  apiName: 'approveLift',
  type: 'action',
  unsanitizedApiName: 'approve-lift',
  osdkMetadata: $osdkMetadata,
};
