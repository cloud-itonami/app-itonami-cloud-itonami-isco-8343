import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decommissionCrane {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    craneAssetId: {
      displayName: 'CraneAssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    craneType: {
      displayName: 'CraneType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    liftRecordId: {
      displayName: 'LiftRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maxCapacityKg: {
      displayName: 'MaxCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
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
   * Marks a crane asset as decommissioned and removes it from the active equipment ledger.
   */
  export interface Params {
    readonly craneAssetId: ActionParam.PrimitiveType<'string'>;

    readonly craneType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly liftRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly maxCapacityKg: ActionParam.PrimitiveType<'double'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a crane asset as decommissioned and removes it from the active equipment ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decommissionCrane.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decommissionCrane.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a crane asset as decommissioned and removes it from the active equipment ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} craneAssetId
 * @param {ActionParam.PrimitiveType<"string">} craneType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceDate
 * @param {ActionParam.PrimitiveType<"string">} [liftRecordId]
 * @param {ActionParam.PrimitiveType<"double">} maxCapacityKg
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decommissionCrane extends ActionDefinition<decommissionCrane.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decommissionCrane';
    description: 'Marks a crane asset as decommissioned and removes it from the active equipment ledger.';
    displayName: 'Decommission Crane';
    modifiedEntities: {
      CraneAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: decommissionCrane.ParamsDefinition;
    rid: 'ri.action.decommission-crane';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decommission-crane';

    signatures: decommissionCrane.Signatures;
  };
  apiName: 'decommissionCrane';
  type: 'action';
  unsanitizedApiName: 'decommission-crane';
  osdkMetadata: typeof $osdkMetadata;
}

export const decommissionCrane: decommissionCrane = {
  apiName: 'decommissionCrane',
  type: 'action',
  unsanitizedApiName: 'decommission-crane',
  osdkMetadata: $osdkMetadata,
};
