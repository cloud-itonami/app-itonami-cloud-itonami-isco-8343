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

export namespace CraneAsset {
  export type PropertyKeys =
    | 'craneAssetId'
    | 'craneType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastMaintenanceDate'
    | 'liftRecordId'
    | 'maxCapacityKg'
    | 'operationalStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly craneAsset: $SingleLinkAccessor<LiftRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CraneAssetId'
     */
    readonly craneAssetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CraneType'
     */
    readonly craneType: $PropType['string'] | undefined;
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
     *   display name: 'LastMaintenanceDate'
     */
    readonly lastMaintenanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LiftRecordId'
     */
    readonly liftRecordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxCapacityKg'
     */
    readonly maxCapacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CraneAsset, CraneAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CraneAsset.Props = keyof CraneAsset.Props,
  > = $Osdk.Instance<CraneAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CraneAsset.Props = keyof CraneAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CraneAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CraneAsset';
  primaryKeyApiName: 'craneAssetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CraneAsset.ObjectSet;
    props: CraneAsset.Props;
    linksType: CraneAsset.Links;
    strictProps: CraneAsset.StrictProps;
    requiredProps: 'craneAssetId';
    apiName: 'CraneAsset';
    description: "A physical crane or hoist unit registered in the practice's equipment ledger, with maintenance and capacity metadata.";
    displayName: 'Crane Asset';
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
      craneAsset: $ObjectMetadata.Link<LiftRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'craneAssetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CraneAssetId'
       */
      craneAssetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CraneType'
       */
      craneType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastMaintenanceDate'
       */
      lastMaintenanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiftRecordId'
       */
      liftRecordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxCapacityKg'
       */
      maxCapacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CraneAsset';
    status: 'ACTIVE';
    titleProperty: 'craneAssetId';
    type: 'object';
    visibility: undefined;
  };
}

export const CraneAsset = {
  type: 'object',
  apiName: 'CraneAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'craneAssetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CraneAsset',
  },
} satisfies CraneAsset & { internalDoNotUseMetadata: { rid: string } } as CraneAsset;
