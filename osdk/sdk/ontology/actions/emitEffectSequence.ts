import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitEffectSequence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allEffectsGated: {
      displayName: 'AllEffectsGated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cursorAdvanced: {
      displayName: 'CursorAdvanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    executionMode: {
      displayName: 'ExecutionMode';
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
    sequenceProducedAt: {
      displayName: 'SequenceProducedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sinkAcknowledgedCount: {
      displayName: 'SinkAcknowledgedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Produces an ordered sequence of effects from translated Graph delta records, gated through attestation checks.
   */
  export interface Params {
    readonly allEffectsGated: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cursorAdvanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly effectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sequenceProducedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sinkAcknowledgedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces an ordered sequence of effects from translated Graph delta records, gated through attestation checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitEffectSequence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitEffectSequence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces an ordered sequence of effects from translated Graph delta records, gated through attestation checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} allEffectsGated
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [cursorAdvanced]
 * @param {ActionParam.PrimitiveType<"integer">} effectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} sequenceProducedAt
 * @param {ActionParam.PrimitiveType<"integer">} [sinkAcknowledgedCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitEffectSequence extends ActionDefinition<emitEffectSequence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitEffectSequence';
    description: 'Produces an ordered sequence of effects from translated Graph delta records, gated through attestation checks.';
    displayName: 'Emit Effect Sequence';
    modifiedEntities: {
      EffectSequence: {
        created: true;
        modified: false;
      };
    };
    parameters: emitEffectSequence.ParamsDefinition;
    rid: 'ri.action.emit-effect-sequence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-effect-sequence';

    signatures: emitEffectSequence.Signatures;
  };
  apiName: 'emitEffectSequence';
  type: 'action';
  unsanitizedApiName: 'emit-effect-sequence';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitEffectSequence: emitEffectSequence = {
  apiName: 'emitEffectSequence',
  type: 'action',
  unsanitizedApiName: 'emit-effect-sequence',
  osdkMetadata: $osdkMetadata,
};
