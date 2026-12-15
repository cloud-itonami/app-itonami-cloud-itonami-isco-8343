import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LiftRecord } from './LiftRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OperatorCredential {
  export type PropertyKeys =
    | 'createdAt'
    | 'credentialExpiry'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAuthorized'
    | 'iscoCode'
    | 'operatorCredentialId'
    | 'qualificationLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatorCredentials: LiftRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialExpiry'
     */
    readonly credentialExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAuthorized'
     */
    readonly isAuthorized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorCredentialId'
     */
    readonly operatorCredentialId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'QualificationLevel'
     */
    readonly qualificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OperatorCredential, OperatorCredential.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorCredential.Props = keyof OperatorCredential.Props,
  > = $Osdk.Instance<OperatorCredential, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorCredential.Props = keyof OperatorCredential.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OperatorCredential extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OperatorCredential';
  primaryKeyApiName: 'operatorCredentialId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OperatorCredential.ObjectSet;
    props: OperatorCredential.Props;
    linksType: OperatorCredential.Links;
    strictProps: OperatorCredential.StrictProps;
    requiredProps: 'operatorCredentialId';
    apiName: 'OperatorCredential';
    description: 'A credential record for a crane operator or robot operator, tracking ISCO-08 8343 qualification and authorization status.';
    displayName: 'Operator Credential';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operatorCredentials: $ObjectMetadata.Link<LiftRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operatorCredentialId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialExpiry'
       */
      credentialExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAuthorized'
       */
      isAuthorized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorCredentialId'
       */
      operatorCredentialId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualificationLevel'
       */
      qualificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OperatorCredential';
    status: 'ACTIVE';
    titleProperty: 'operatorCredentialId';
    type: 'object';
    visibility: undefined;
  };
}

export const OperatorCredential = {
  type: 'object',
  apiName: 'OperatorCredential',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operatorCredentialId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OperatorCredential',
  },
} satisfies OperatorCredential & { internalDoNotUseMetadata: { rid: string } } as OperatorCredential;
