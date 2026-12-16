import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureWaybackSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archiveOrgId: {
      displayName: 'ArchiveOrgId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    captureTimestamp: {
      displayName: 'CaptureTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    httpStatus: {
      displayName: 'HttpStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotUrl: {
      displayName: 'SnapshotUrl';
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
   * Requests an Internet Archive snapshot of the published disclosure page.
   */
  export interface Params {
    readonly archiveOrgId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly captureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpStatus: ActionParam.PrimitiveType<'integer'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Requests an Internet Archive snapshot of the published disclosure page.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureWaybackSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureWaybackSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Requests an Internet Archive snapshot of the published disclosure page.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [archiveOrgId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} captureTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} httpStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} snapshotUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureWaybackSnapshot extends ActionDefinition<captureWaybackSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureWaybackSnapshot';
    description: 'Requests an Internet Archive snapshot of the published disclosure page.';
    displayName: 'Capture Wayback Snapshot';
    modifiedEntities: {
      WaybackSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureWaybackSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-wayback-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-wayback-snapshot';

    signatures: captureWaybackSnapshot.Signatures;
  };
  apiName: 'captureWaybackSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-wayback-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureWaybackSnapshot: captureWaybackSnapshot = {
  apiName: 'captureWaybackSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-wayback-snapshot',
  osdkMetadata: $osdkMetadata,
};
