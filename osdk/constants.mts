export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7320" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-732-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketresearchpollingisic7320" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7320" as const;
export const ONTOLOGY_DISPLAY_NAME = "Market Research & Public Opinion Polling Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC Rev.5 7320 domain ontology covering survey intake, sampling integrity, evidence assessment, and findings-report publication for open-source market-research operators." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-research-polling-isic-7320-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveyIntake": "entityId",
  "SamplingFrame": "entityId",
  "EvidenceAssessment": "entityId",
  "FindingsReport": "entityId",
  "PollingOperator": "entityId",
  "GovernanceLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-survey-intake": {
    "objectType": "SurveyIntake",
    "primaryKey": "entityId"
  },
  "screen-sampling-representativeness": {
    "objectType": "SamplingFrame",
    "primaryKey": "entityId"
  },
  "conduct-evidence-assessment": {
    "objectType": "EvidenceAssessment",
    "primaryKey": "entityId"
  },
  "publish-findings-report": {
    "objectType": "FindingsReport",
    "primaryKey": "entityId"
  },
  "verify-polling-operator": {
    "objectType": "PollingOperator",
    "primaryKey": "entityId"
  },
  "append-governance-ledger-entry": {
    "objectType": "GovernanceLedger",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
