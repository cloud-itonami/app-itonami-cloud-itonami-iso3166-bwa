export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bwamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bwa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Botswana Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Botswana public-sector market-entry compliance covering procurement registration, business/tax filing, citizen-reservation rules, and the MarketEntry-LLM advisor-to-Governor decision pipe" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bwa-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "TaxFilingRecord": "entityId",
  "CitizenReservationRule": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-ppra-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "submit-tax-filing": {
    "objectType": "TaxFilingRecord",
    "primaryKey": "entityId"
  },
  "governor-review-decision": {
    "objectType": "ComplianceGovernorDecision",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
