import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyIdentityClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimType: {
      displayName: 'ClaimType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimValue: {
      displayName: 'ClaimValue';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Cryptographically verifies a single identity claim from the identity-claims.edn specification.
   */
  export interface Params {
    readonly claimType: ActionParam.PrimitiveType<'string'>;

    readonly claimValue: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cryptographically verifies a single identity claim from the identity-claims.edn specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyIdentityClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyIdentityClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cryptographically verifies a single identity claim from the identity-claims.edn specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimType
 * @param {ActionParam.PrimitiveType<"string">} claimValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyIdentityClaim extends ActionDefinition<verifyIdentityClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyIdentityClaim';
    description: 'Cryptographically verifies a single identity claim from the identity-claims.edn specification.';
    displayName: 'Verify Identity Claim';
    modifiedEntities: {
      IdentityClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyIdentityClaim.ParamsDefinition;
    rid: 'ri.action.verify-identity-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-identity-claim';

    signatures: verifyIdentityClaim.Signatures;
  };
  apiName: 'verifyIdentityClaim';
  type: 'action';
  unsanitizedApiName: 'verify-identity-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyIdentityClaim: verifyIdentityClaim = {
  apiName: 'verifyIdentityClaim',
  type: 'action',
  unsanitizedApiName: 'verify-identity-claim',
  osdkMetadata: $osdkMetadata,
};
