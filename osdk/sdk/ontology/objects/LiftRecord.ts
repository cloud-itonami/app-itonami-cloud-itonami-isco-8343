import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CraneAsset } from './CraneAsset.js';
import type { RiggingLogEntry } from './RiggingLogEntry.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { OperatorCredential } from './OperatorCredential.js';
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

export namespace LiftRecord {
  export type PropertyKeys =
    | 'auditEntryId'
    | 'craneCapacityKg'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'governorPolicyId'
    | 'liftRecordId'
    | 'liftTimestamp'
    | 'loadWeightKg'
    | 'operatorCredentialId'
    | 'operatorId'
    | 'riggingLogId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly liftRecord: $SingleLinkAccessor<RiggingLogEntry>;
    readonly liftRecordRef3: $SingleLinkAccessor<GovernorPolicy>;
    readonly liftRecordRef4: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly liftRecordRef5: $SingleLinkAccessor<OperatorCredential>;
    readonly liftRecords: CraneAsset.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditEntryId'
     */
    readonly auditEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CraneCapacityKg'
     */
    readonly craneCapacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorPolicyId'
     */
    readonly governorPolicyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LiftRecordId'
     */
    readonly liftRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LiftTimestamp'
     */
    readonly liftTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadWeightKg'
     */
    readonly loadWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorCredentialId'
     */
    readonly operatorCredentialId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiggingLogId'
     */
    readonly riggingLogId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LiftRecord, LiftRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LiftRecord.Props = keyof LiftRecord.Props,
  > = $Osdk.Instance<LiftRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LiftRecord.Props = keyof LiftRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LiftRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LiftRecord';
  primaryKeyApiName: 'liftRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LiftRecord.ObjectSet;
    props: LiftRecord.Props;
    linksType: LiftRecord.Links;
    strictProps: LiftRecord.StrictProps;
    requiredProps: 'liftRecordId';
    apiName: 'LiftRecord';
    description: 'A single crane lift event logged by the rigging-log robot, capturing load weight, crane configuration, and operator identity.';
    displayName: 'Lift Record';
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
      liftRecord: $ObjectMetadata.Link<RiggingLogEntry, false>;
      liftRecordRef3: $ObjectMetadata.Link<GovernorPolicy, false>;
      liftRecordRef4: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      liftRecordRef5: $ObjectMetadata.Link<OperatorCredential, false>;
      liftRecords: $ObjectMetadata.Link<CraneAsset, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'liftRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditEntryId'
       */
      auditEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CraneCapacityKg'
       */
      craneCapacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorPolicyId'
       */
      governorPolicyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiftRecordId'
       */
      liftRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiftTimestamp'
       */
      liftTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadWeightKg'
       */
      loadWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorCredentialId'
       */
      operatorCredentialId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiggingLogId'
       */
      riggingLogId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LiftRecord';
    status: 'ACTIVE';
    titleProperty: 'liftRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const LiftRecord = {
  type: 'object',
  apiName: 'LiftRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'liftRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LiftRecord',
  },
} satisfies LiftRecord & { internalDoNotUseMetadata: { rid: string } } as LiftRecord;
