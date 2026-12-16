export const REPO_FULL_NAME = "cloud-itonami/app-itonami-m365-ingest" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-m365-ingest-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.m365ingestactorgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiM365Ingest" as const;
export const ONTOLOGY_DISPLAY_NAME = "M365 Ingest Actor Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Microsoft 365 mailbox ingest actor descriptors, attestation gates, identity claims, graph delta records, effect sequences, and ingest cursors — covering declaration, verification" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "m365IngestActorGovernanceToRepositoryAnchor",
    "fromObject": "ActorDescriptor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "m365IngestActorGovernanceToCanonicalParent",
    "fromObject": "ActorDescriptor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/m365-ingest-actor-governance-osdk/1" as const;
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
  "IdentityClaim": "entityId",
  "GraphDeltaRecord": "entityId",
  "EffectSequence": "entityId",
  "IngestCursor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-ingest-cursor": {
    "objectType": "IngestCursor",
    "primaryKey": "entityId"
  },
  "emit-effect-sequence": {
    "objectType": "EffectSequence",
    "primaryKey": "entityId"
  },
  "evaluate-attestation-gate": {
    "objectType": "AttestationGate",
    "primaryKey": "entityId"
  },
  "translate-graph-delta": {
    "objectType": "GraphDeltaRecord",
    "primaryKey": "entityId"
  },
  "verify-identity-claim": {
    "objectType": "IdentityClaim",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
