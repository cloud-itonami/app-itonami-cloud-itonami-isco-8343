import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8343 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLiftRecord = defineObject({
  apiName: "LiftRecord",
  displayName: "Lift Record",
  pluralDisplayName: "Lift Records",
  description: "A single crane lift event logged by the rigging-log robot, capturing load weight, crane configuration, and operator identity.",
  primaryKeyPropertyApiName: "liftRecordId",
  titlePropertyApiName: "liftRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    liftRecordId: str(),
    loadWeightKg: dbl(),
    craneCapacityKg: dbl(),
    operatorId: str(),
    liftTimestamp: ts(),
    governorApproved: bool(),
    riggingLogId: str(),
    governorPolicyId: str(),
    auditEntryId: str(),
    operatorCredentialId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiggingLogEntry = defineObject({
  apiName: "RiggingLogEntry",
  displayName: "Rigging Log Entry",
  pluralDisplayName: "Rigging Log Entrys",
  description: "A pre-lift inspection checklist entry recorded by the load-inspection robot, documenting rigging condition and safety compliance.",
  primaryKeyPropertyApiName: "riggingLogId",
  titlePropertyApiName: "riggingLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    riggingLogId: str(),
    inspectionResult: str(),
    defectCount: int(),
    inspectionTimestamp: ts(),
    robotOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraneAsset = defineObject({
  apiName: "CraneAsset",
  displayName: "Crane Asset",
  pluralDisplayName: "Crane Assets",
  description: "A physical crane or hoist unit registered in the practice's equipment ledger, with maintenance and capacity metadata.",
  primaryKeyPropertyApiName: "craneAssetId",
  titlePropertyApiName: "craneAssetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    craneAssetId: str(),
    craneType: str(),
    maxCapacityKg: dbl(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    liftRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the Crane Operations Governor to gate actions such as lifts exceeding registered capacity.",
  primaryKeyPropertyApiName: "governorPolicyId",
  titlePropertyApiName: "governorPolicyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorPolicyId: str(),
    policySeverity: str(),
    requiresHumanSignoff: bool(),
    policyDescription: str(),
    activationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a governance decision, action execution, or policy evaluation event.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    decisionOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorCredential = defineObject({
  apiName: "OperatorCredential",
  displayName: "Operator Credential",
  pluralDisplayName: "Operator Credentials",
  description: "A credential record for a crane operator or robot operator, tracking ISCO-08 8343 qualification and authorization status.",
  primaryKeyPropertyApiName: "operatorCredentialId",
  titlePropertyApiName: "operatorCredentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorCredentialId: str(),
    iscoCode: str(),
    qualificationLevel: str(),
    credentialExpiry: ts(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLiftRecordForCrane = defineLink({
  apiName: "liftRecordForCrane",
  one: {
    object: objLiftRecord,
    metadata: {
      apiName: "liftRecords",
      displayName: "liftRecords",
      pluralDisplayName: "liftRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraneAsset,
    metadata: {
      apiName: "craneAsset",
      displayName: "craneAsset",
      pluralDisplayName: "craneAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "liftRecordId",
});

export const linkRiggingLogPrecedesLift = defineLink({
  apiName: "riggingLogPrecedesLift",
  one: {
    object: objRiggingLogEntry,
    metadata: {
      apiName: "riggingLogEntries",
      displayName: "riggingLogEntries",
      pluralDisplayName: "riggingLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiftRecord,
    metadata: {
      apiName: "liftRecord",
      displayName: "liftRecord",
      pluralDisplayName: "liftRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riggingLogId",
});

export const linkGovernorPolicyGatesLift = defineLink({
  apiName: "governorPolicyGatesLift",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiftRecord,
    metadata: {
      apiName: "liftRecordRef3",
      displayName: "liftRecordRef3",
      pluralDisplayName: "liftRecordRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorPolicyId",
});

export const linkAuditLedgerRecordsAction = defineLink({
  apiName: "auditLedgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiftRecord,
    metadata: {
      apiName: "liftRecordRef4",
      displayName: "liftRecordRef4",
      pluralDisplayName: "liftRecordRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "auditEntryId",
});

export const linkOperatorCredentialAuthorizesLift = defineLink({
  apiName: "operatorCredentialAuthorizesLift",
  one: {
    object: objOperatorCredential,
    metadata: {
      apiName: "operatorCredentials",
      displayName: "operatorCredentials",
      pluralDisplayName: "operatorCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiftRecord,
    metadata: {
      apiName: "liftRecordRef5",
      displayName: "liftRecordRef5",
      pluralDisplayName: "liftRecordRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorCredentialId",
});

export const actionProposeLift = defineCreateObjectAction({
  objectType: objLiftRecord,
  apiName: "propose-lift",
  displayName: "Propose Lift",
  description: "The rigging-log robot proposes a new lift record with load weight and crane configuration for governor review.",
  status: "active",
  parameterConfiguration: {
    liftRecordId: reqStr(),
    loadWeightKg: reqDbl(),
    craneCapacityKg: reqDbl(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveLift = defineCreateObjectAction({
  objectType: objLiftRecord,
  apiName: "approve-lift",
  displayName: "Approve Lift",
  description: "A human operator or the governor approves a proposed lift that meets all safety thresholds.",
  status: "active",
  parameterConfiguration: {
    liftRecordId: reqStr(),
    loadWeightKg: reqDbl(),
    craneCapacityKg: reqDbl(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectLift = defineCreateObjectAction({
  objectType: objLiftRecord,
  apiName: "reject-lift",
  displayName: "Reject Lift",
  description: "The Crane Operations Governor or a human reviewer rejects a proposed lift due to capacity or safety concerns.",
  status: "active",
  parameterConfiguration: {
    liftRecordId: reqStr(),
    loadWeightKg: reqDbl(),
    craneCapacityKg: reqDbl(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRiggingInspection = defineCreateObjectAction({
  objectType: objRiggingLogEntry,
  apiName: "log-rigging-inspection",
  displayName: "Log Rigging Inspection",
  description: "The load-inspection robot records a pre-lift rigging inspection result and defect count.",
  status: "active",
  parameterConfiguration: {
    riggingLogId: reqStr(),
    inspectionResult: reqStr(),
    defectCount: reqInt(),
    inspectionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewOperatorCredential = defineCreateObjectAction({
  objectType: objOperatorCredential,
  apiName: "renew-operator-credential",
  displayName: "Renew Operator Credential",
  description: "Renews an operator's ISCO-08 8343 qualification credential before expiry.",
  status: "active",
  parameterConfiguration: {
    operatorCredentialId: reqStr(),
    iscoCode: reqStr(),
    qualificationLevel: reqStr(),
    credentialExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecommissionCrane = defineCreateObjectAction({
  objectType: objCraneAsset,
  apiName: "decommission-crane",
  displayName: "Decommission Crane",
  description: "Marks a crane asset as decommissioned and removes it from the active equipment ledger.",
  status: "active",
  parameterConfiguration: {
    craneAssetId: reqStr(),
    craneType: reqStr(),
    maxCapacityKg: reqDbl(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
