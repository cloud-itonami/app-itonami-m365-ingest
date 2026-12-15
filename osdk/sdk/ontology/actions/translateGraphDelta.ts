import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace translateGraphDelta {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeDirection: {
      displayName: 'ChangeDirection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    graphChangeKey: {
      displayName: 'GraphChangeKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rawPayloadSizeBytes: {
      displayName: 'RawPayloadSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    resourceType: {
      displayName: 'ResourceType';
      multiplicity: false;
      nullable: false;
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
   * Converts a raw Microsoft Graph delta response into a canonical GraphDeltaRecord for downstream processing.
   */
  export interface Params {
    readonly changeDirection: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphChangeKey: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rawPayloadSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly resourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Converts a raw Microsoft Graph delta response into a canonical GraphDeltaRecord for downstream processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: translateGraphDelta.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<translateGraphDelta.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Converts a raw Microsoft Graph delta response into a canonical GraphDeltaRecord for downstream processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeDirection
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphChangeKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [rawPayloadSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} resourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface translateGraphDelta extends ActionDefinition<translateGraphDelta.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'translateGraphDelta';
    description: 'Converts a raw Microsoft Graph delta response into a canonical GraphDeltaRecord for downstream processing.';
    displayName: 'Translate Graph Delta';
    modifiedEntities: {
      GraphDeltaRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: translateGraphDelta.ParamsDefinition;
    rid: 'ri.action.translate-graph-delta';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'translate-graph-delta';

    signatures: translateGraphDelta.Signatures;
  };
  apiName: 'translateGraphDelta';
  type: 'action';
  unsanitizedApiName: 'translate-graph-delta';
  osdkMetadata: typeof $osdkMetadata;
}

export const translateGraphDelta: translateGraphDelta = {
  apiName: 'translateGraphDelta',
  type: 'action',
  unsanitizedApiName: 'translate-graph-delta',
  osdkMetadata: $osdkMetadata,
};
