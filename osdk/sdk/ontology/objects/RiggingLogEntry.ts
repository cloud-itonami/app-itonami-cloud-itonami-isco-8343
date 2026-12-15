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

export namespace RiggingLogEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'defectCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inspectionResult'
    | 'inspectionTimestamp'
    | 'riggingLogId'
    | 'robotOperatorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly riggingLogEntries: LiftRecord.ObjectSet;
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
     *   display name: 'DefectCount'
     */
    readonly defectCount: $PropType['integer'] | undefined;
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
     *   display name: 'InspectionResult'
     */
    readonly inspectionResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionTimestamp'
     */
    readonly inspectionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiggingLogId'
     */
    readonly riggingLogId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RobotOperatorId'
     */
    readonly robotOperatorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RiggingLogEntry, RiggingLogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiggingLogEntry.Props = keyof RiggingLogEntry.Props,
  > = $Osdk.Instance<RiggingLogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiggingLogEntry.Props = keyof RiggingLogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RiggingLogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RiggingLogEntry';
  primaryKeyApiName: 'riggingLogId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RiggingLogEntry.ObjectSet;
    props: RiggingLogEntry.Props;
    linksType: RiggingLogEntry.Links;
    strictProps: RiggingLogEntry.StrictProps;
    requiredProps: 'riggingLogId';
    apiName: 'RiggingLogEntry';
    description: 'A pre-lift inspection checklist entry recorded by the load-inspection robot, documenting rigging condition and safety compliance.';
    displayName: 'Rigging Log Entry';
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
      riggingLogEntries: $ObjectMetadata.Link<LiftRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'riggingLogId';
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
       *   display name: 'DefectCount'
       */
      defectCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'InspectionResult'
       */
      inspectionResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionTimestamp'
       */
      inspectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiggingLogId'
       */
      riggingLogId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotOperatorId'
       */
      robotOperatorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RiggingLogEntry';
    status: 'ACTIVE';
    titleProperty: 'riggingLogId';
    type: 'object';
    visibility: undefined;
  };
}

export const RiggingLogEntry = {
  type: 'object',
  apiName: 'RiggingLogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'riggingLogId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RiggingLogEntry',
  },
} satisfies RiggingLogEntry & { internalDoNotUseMetadata: { rid: string } } as RiggingLogEntry;
