export const REPO_FULL_NAME = "cloud-itonami/app-itonami-m365-ingest" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-m365-ingest-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.m365ingestactorgate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiM365Ingest" as const;
export const ONTOLOGY_DISPLAY_NAME = "M365 Ingest Actor Descriptor & Gate Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the Microsoft 365 mailbox ingestion actor descriptor, its deny-by-default attestation gate, and the executor pipeline that translates Graph delta responses into ordered effect sequences without" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/m365-ingest-actor-gate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorDescriptor": "entityId",
  "AttestationGate": "entityId",
  "GraphDeltaRecord": "entityId",
  "EffectSequence": "entityId",
  "IngestCursor": "entityId",
  "IdentityClaim": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-attestation-gate": {
    "objectType": "AttestationGate",
    "primaryKey": "entityId"
  },
  "translate-graph-delta": {
    "objectType": "GraphDeltaRecord",
    "primaryKey": "entityId"
  },
  "emit-effect-sequence": {
    "objectType": "EffectSequence",
    "primaryKey": "entityId"
  },
  "advance-ingest-cursor": {
    "objectType": "IngestCursor",
    "primaryKey": "entityId"
  },
  "verify-identity-claim": {
    "objectType": "IdentityClaim",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
