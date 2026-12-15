import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewOperatorCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialExpiry: {
      displayName: 'CredentialExpiry';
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
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorCredentialId: {
      displayName: 'OperatorCredentialId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualificationLevel: {
      displayName: 'QualificationLevel';
      multiplicity: false;
      nullable: false;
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
   * Renews an operator's ISCO-08 8343 qualification credential before expiry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly operatorCredentialId: ActionParam.PrimitiveType<'string'>;

    readonly qualificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renews an operator's ISCO-08 8343 qualification credential before expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewOperatorCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewOperatorCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renews an operator's ISCO-08 8343 qualification credential before expiry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} credentialExpiry
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} operatorCredentialId
 * @param {ActionParam.PrimitiveType<"string">} qualificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewOperatorCredential extends ActionDefinition<renewOperatorCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewOperatorCredential';
    description: "Renews an operator's ISCO-08 8343 qualification credential before expiry.";
    displayName: 'Renew Operator Credential';
    modifiedEntities: {
      OperatorCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: renewOperatorCredential.ParamsDefinition;
    rid: 'ri.action.renew-operator-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-operator-credential';

    signatures: renewOperatorCredential.Signatures;
  };
  apiName: 'renewOperatorCredential';
  type: 'action';
  unsanitizedApiName: 'renew-operator-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewOperatorCredential: renewOperatorCredential = {
  apiName: 'renewOperatorCredential',
  type: 'action',
  unsanitizedApiName: 'renew-operator-credential',
  osdkMetadata: $osdkMetadata,
};
