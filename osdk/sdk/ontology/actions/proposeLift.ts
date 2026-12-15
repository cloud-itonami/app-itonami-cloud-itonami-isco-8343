import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeLift {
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
   * The rigging-log robot proposes a new lift record with load weight and crane configuration for governor review.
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
     * The rigging-log robot proposes a new lift record with load weight and crane configuration for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeLift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeLift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The rigging-log robot proposes a new lift record with load weight and crane configuration for governor review.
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
export interface proposeLift extends ActionDefinition<proposeLift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeLift';
    description: 'The rigging-log robot proposes a new lift record with load weight and crane configuration for governor review.';
    displayName: 'Propose Lift';
    modifiedEntities: {
      LiftRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeLift.ParamsDefinition;
    rid: 'ri.action.propose-lift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-lift';

    signatures: proposeLift.Signatures;
  };
  apiName: 'proposeLift';
  type: 'action';
  unsanitizedApiName: 'propose-lift';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeLift: proposeLift = {
  apiName: 'proposeLift',
  type: 'action',
  unsanitizedApiName: 'propose-lift',
  osdkMetadata: $osdkMetadata,
};
