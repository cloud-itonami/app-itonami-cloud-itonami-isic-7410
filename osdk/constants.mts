export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7410" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-741-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.specializeddesignactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7410" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 7410 Specialized Design Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a design-studio actor covering project intake, professional-standards evidence assessment, IP/licensing-conflict screening, and deliverable release under open-source governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/specialized-design-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignProjectIntake": "entityId",
  "StandardsEvidenceRecord": "entityId",
  "IpConflictScreening": "entityId",
  "DeliverableRelease": "entityId",
  "DesignProfessional": "entityId",
  "GovernanceAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-project-intake": {
    "objectType": "DesignProjectIntake",
    "primaryKey": "entityId"
  },
  "verify-standards-evidence": {
    "objectType": "StandardsEvidenceRecord",
    "primaryKey": "entityId"
  },
  "run-ip-conflict-screening": {
    "objectType": "IpConflictScreening",
    "primaryKey": "entityId"
  },
  "release-deliverable": {
    "objectType": "DeliverableRelease",
    "primaryKey": "entityId"
  },
  "record-governance-audit": {
    "objectType": "GovernanceAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
