<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-m365-ingest — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-m365-ingest-v1`
- **Display Name**: M365 Ingest Actor Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `m365IngestActorGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `m365IngestActorGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorDescriptor` (PK: `entityId`) — A declarative manifest describing what an actor names, what it requires, and which pipeline it declares — not an executor.
- `AttestationGate` (PK: `entityId`) — A deny-by-default gate that blocks effect emission unless all required attestations are satisfied.
- `IdentityClaim` (PK: `entityId`) — A verifiable identity claim record used during attestation gate evaluation.
- `GraphDeltaRecord` (PK: `entityId`) — A canonical record translated from a Microsoft Graph delta response into a structured ontology object.
- `EffectSequence` (PK: `entityId`) — An ordered sequence of effects emitted by the executor after passing the attestation gate — no HTTP dispatch occurs within this ontology.
- `IngestCursor` (PK: `entityId`) — A cursor tracking the position of Microsoft 365 mailbox ingestion progress.
