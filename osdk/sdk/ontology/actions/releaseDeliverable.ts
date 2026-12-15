import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseDeliverable {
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
    isPublicRelease: {
      displayName: 'IsPublicRelease';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseVersion: {
      displayName: 'ReleaseVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDesignHours: {
      displayName: 'TotalDesignHours';
      multiplicity: false;
      nullable: false;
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
   * Publishes a completed design deliverable after confirming all standards evidence and IP screening gates have passed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicRelease?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseVersion: ActionParam.PrimitiveType<'string'>;

    readonly totalDesignHours: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a completed design deliverable after confirming all standards evidence and IP screening gates have passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseDeliverable.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseDeliverable.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a completed design deliverable after confirming all standards evidence and IP screening gates have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicRelease]
 * @param {ActionParam.PrimitiveType<"timestamp">} releasedAt
 * @param {ActionParam.PrimitiveType<"string">} releaseVersion
 * @param {ActionParam.PrimitiveType<"integer">} totalDesignHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseDeliverable extends ActionDefinition<releaseDeliverable.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseDeliverable';
    description: 'Publishes a completed design deliverable after confirming all standards evidence and IP screening gates have passed.';
    displayName: 'Release Deliverable';
    modifiedEntities: {
      DeliverableRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseDeliverable.ParamsDefinition;
    rid: 'ri.action.release-deliverable';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-deliverable';

    signatures: releaseDeliverable.Signatures;
  };
  apiName: 'releaseDeliverable';
  type: 'action';
  unsanitizedApiName: 'release-deliverable';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseDeliverable: releaseDeliverable = {
  apiName: 'releaseDeliverable',
  type: 'action',
  unsanitizedApiName: 'release-deliverable',
  osdkMetadata: $osdkMetadata,
};
