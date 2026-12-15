import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceIngestCursor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentDeltaLink: {
      displayName: 'CurrentDeltaLink';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cursorStale: {
      displayName: 'CursorStale';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    lastAdvancedAt: {
      displayName: 'LastAdvancedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recordsProcessed: {
      displayName: 'RecordsProcessed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sinkConfirmedRecords: {
      displayName: 'SinkConfirmedRecords';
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
   * Moves the delta stream cursor forward, but only after the sink has confirmed the number of written records.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentDeltaLink: ActionParam.PrimitiveType<'string'>;

    readonly cursorStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAdvancedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recordsProcessed: ActionParam.PrimitiveType<'integer'>;

    readonly sinkConfirmedRecords?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves the delta stream cursor forward, but only after the sink has confirmed the number of written records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceIngestCursor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceIngestCursor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves the delta stream cursor forward, but only after the sink has confirmed the number of written records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentDeltaLink
 * @param {ActionParam.PrimitiveType<"boolean">} [cursorStale]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAdvancedAt
 * @param {ActionParam.PrimitiveType<"integer">} recordsProcessed
 * @param {ActionParam.PrimitiveType<"integer">} [sinkConfirmedRecords]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceIngestCursor extends ActionDefinition<advanceIngestCursor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceIngestCursor';
    description: 'Moves the delta stream cursor forward, but only after the sink has confirmed the number of written records.';
    displayName: 'Advance Ingest Cursor';
    modifiedEntities: {
      IngestCursor: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceIngestCursor.ParamsDefinition;
    rid: 'ri.action.advance-ingest-cursor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-ingest-cursor';

    signatures: advanceIngestCursor.Signatures;
  };
  apiName: 'advanceIngestCursor';
  type: 'action';
  unsanitizedApiName: 'advance-ingest-cursor';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceIngestCursor: advanceIngestCursor = {
  apiName: 'advanceIngestCursor',
  type: 'action',
  unsanitizedApiName: 'advance-ingest-cursor',
  osdkMetadata: $osdkMetadata,
};
