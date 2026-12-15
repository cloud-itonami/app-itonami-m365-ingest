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
  description: "Common governed interface for cloud-itonami/app-itonami-m365-ingest under ADR-2608130100 and ADR-0093.",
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

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The declarative identity and capability manifest for the m365-ingest actor, including its DID, declared pipeline stages, and required attestation claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didWebIdentifier: str(),
    didWebResolvable: str(),
    manifestUri: str(),
    declaredPipelineStages: str(),
    requiresAttestation: bool(),
    lastManifestSync: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Deny-by-Default Gate",
  pluralDisplayName: "Deny-by-Default Gates",
  description: "The murakumo gate that blocks all effects unless a complete set of attestation claims is present; represents the decision boundary between authorized and denied execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateVerdict: str(),
    requiredClaimsFulfilled: bool(),
    missingClaims: str(),
    evaluationTimestamp: ts(),
    sourceActorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphDeltaRecord = defineObject({
  apiName: "GraphDeltaRecord",
  displayName: "Graph Delta Record",
  pluralDisplayName: "Graph Delta Records",
  description: "A canonical record translated from a Microsoft Graph delta response, representing a single change event in the mailbox data source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphChangeKey: str(),
    resourceType: str(),
    changeDirection: str(),
    ingestedAt: ts(),
    rawPayloadSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffectSequence = defineObject({
  apiName: "EffectSequence",
  displayName: "Effect Sequence",
  pluralDisplayName: "Effect Sequences",
  description: "An ordered list of effects produced by the executor after passing through the gate, representing intended write operations that are NOT executed by this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectCount: int(),
    allEffectsGated: bool(),
    sequenceProducedAt: ts(),
    sinkAcknowledgedCount: int(),
    cursorAdvanced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestCursor = defineObject({
  apiName: "IngestCursor",
  displayName: "Ingest Cursor",
  pluralDisplayName: "Ingest Cursors",
  description: "The checkpoint that tracks the position in the Microsoft Graph delta stream; only advances after the sink confirms written record count.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentDeltaLink: str(),
    lastAdvancedAt: ts(),
    recordsProcessed: int(),
    sinkConfirmedRecords: int(),
    cursorStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "A single attestation claim from the identity-claims.edn specification, used by the gate to determine whether effects should be permitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimType: str(),
    claimValue: str(),
    isVerified: bool(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorDescriptorRequiresGate = defineLink({
  apiName: "actorDescriptorRequiresGate",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "gateEvaluations",
      displayName: "gateEvaluations",
      pluralDisplayName: "gateEvaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "requiringActor",
      displayName: "requiringActor",
      pluralDisplayName: "requiringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGraphDeltaProducesEffect = defineLink({
  apiName: "graphDeltaProducesEffect",
  one: {
    object: objGraphDeltaRecord,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectSequence,
    metadata: {
      apiName: "producedSequence",
      displayName: "producedSequence",
      pluralDisplayName: "producedSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEffectSequenceAdvancesCursor = defineLink({
  apiName: "effectSequenceAdvancesCursor",
  one: {
    object: objEffectSequence,
    metadata: {
      apiName: "cursorAdvancements",
      displayName: "cursorAdvancements",
      pluralDisplayName: "cursorAdvancements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIngestCursor,
    metadata: {
      apiName: "advancedCursor",
      displayName: "advancedCursor",
      pluralDisplayName: "advancedCursor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityClaimSatisfiesGate = defineLink({
  apiName: "identityClaimSatisfiesGate",
  one: {
    object: objIdentityClaim,
    metadata: {
      apiName: "satisfiedClaims",
      displayName: "satisfiedClaims",
      pluralDisplayName: "satisfiedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "evaluatingGate",
      displayName: "evaluatingGate",
      pluralDisplayName: "evaluatingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDescriptorDeclaresClaims = defineLink({
  apiName: "actorDescriptorDeclaresClaims",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "declaredClaims",
      displayName: "declaredClaims",
      pluralDisplayName: "declaredClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityClaim,
    metadata: {
      apiName: "declaringActor",
      displayName: "declaringActor",
      pluralDisplayName: "declaringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluateAttestationGate = defineCreateObjectAction({
  objectType: objAttestationGate,
  apiName: "evaluate-attestation-gate",
  displayName: "Evaluate Attestation Gate",
  description: "Runs the murakumo gate logic against a set of identity claims to produce an allow or deny verdict for the actor descriptor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateVerdict: reqStr(),
    requiredClaimsFulfilled: reqBool(),
    missingClaims: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTranslateGraphDelta = defineCreateObjectAction({
  objectType: objGraphDeltaRecord,
  apiName: "translate-graph-delta",
  displayName: "Translate Graph Delta",
  description: "Converts a raw Microsoft Graph delta response into a canonical GraphDeltaRecord for downstream processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphChangeKey: reqStr(),
    resourceType: reqStr(),
    changeDirection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitEffectSequence = defineCreateObjectAction({
  objectType: objEffectSequence,
  apiName: "emit-effect-sequence",
  displayName: "Emit Effect Sequence",
  description: "Produces an ordered sequence of effects from translated Graph delta records, gated through attestation checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    effectCount: reqInt(),
    allEffectsGated: reqBool(),
    sequenceProducedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceIngestCursor = defineCreateObjectAction({
  objectType: objIngestCursor,
  apiName: "advance-ingest-cursor",
  displayName: "Advance Ingest Cursor",
  description: "Moves the delta stream cursor forward, but only after the sink has confirmed the number of written records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentDeltaLink: reqStr(),
    lastAdvancedAt: reqTs(),
    recordsProcessed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyIdentityClaim = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "verify-identity-claim",
  displayName: "Verify Identity Claim",
  description: "Cryptographically verifies a single identity claim from the identity-claims.edn specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimType: reqStr(),
    claimValue: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
