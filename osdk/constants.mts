export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8343" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-834-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.craneoperationsisco8343" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8343" as const;
export const ONTOLOGY_DISPLAY_NAME = "Crane & Hoist Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent crane and hoist operations practice where a load-inspection robot logs rigging records under a governor-gated actor, enforcing ISCO-08 8343 safety and audit-ledger" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crane-operations-isco-8343-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LiftRecord": "liftRecordId",
  "RiggingLogEntry": "riggingLogId",
  "CraneAsset": "craneAssetId",
  "GovernorPolicy": "governorPolicyId",
  "AuditLedgerEntry": "auditEntryId",
  "OperatorCredential": "operatorCredentialId"
} as const;
export const ACTION_BINDINGS = {
  "propose-lift": {
    "objectType": "LiftRecord",
    "primaryKey": "liftRecordId"
  },
  "approve-lift": {
    "objectType": "LiftRecord",
    "primaryKey": "liftRecordId"
  },
  "reject-lift": {
    "objectType": "LiftRecord",
    "primaryKey": "liftRecordId"
  },
  "log-rigging-inspection": {
    "objectType": "RiggingLogEntry",
    "primaryKey": "riggingLogId"
  },
  "renew-operator-credential": {
    "objectType": "OperatorCredential",
    "primaryKey": "operatorCredentialId"
  },
  "decommission-crane": {
    "objectType": "CraneAsset",
    "primaryKey": "craneAssetId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
