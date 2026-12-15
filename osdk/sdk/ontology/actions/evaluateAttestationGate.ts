import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateAttestationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateVerdict: {
      displayName: 'GateVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missingClaims: {
      displayName: 'MissingClaims';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredClaimsFulfilled: {
      displayName: 'RequiredClaimsFulfilled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceActorId: {
      displayName: 'SourceActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs the murakumo gate logic against a set of identity claims to produce an allow or deny verdict for the actor descriptor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateVerdict: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missingClaims: ActionParam.PrimitiveType<'string'>;

    readonly requiredClaimsFulfilled: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the murakumo gate logic against a set of identity claims to produce an allow or deny verdict for the actor descriptor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateAttestationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateAttestationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the murakumo gate logic against a set of identity claims to produce an allow or deny verdict for the actor descriptor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateVerdict
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} missingClaims
 * @param {ActionParam.PrimitiveType<"boolean">} requiredClaimsFulfilled
 * @param {ActionParam.PrimitiveType<"string">} [sourceActorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateAttestationGate extends ActionDefinition<evaluateAttestationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateAttestationGate';
    description: 'Runs the murakumo gate logic against a set of identity claims to produce an allow or deny verdict for the actor descriptor.';
    displayName: 'Evaluate Attestation Gate';
    modifiedEntities: {
      AttestationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateAttestationGate.ParamsDefinition;
    rid: 'ri.action.evaluate-attestation-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-attestation-gate';

    signatures: evaluateAttestationGate.Signatures;
  };
  apiName: 'evaluateAttestationGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-attestation-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateAttestationGate: evaluateAttestationGate = {
  apiName: 'evaluateAttestationGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-attestation-gate',
  osdkMetadata: $osdkMetadata,
};
