import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenSamplingRepresentativeness {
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
    frameSource: {
      displayName: 'FrameSource';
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
    marginOfError: {
      displayName: 'MarginOfError';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sampleSize: {
      displayName: 'SampleSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    screeningPassed: {
      displayName: 'ScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    unrepresentativeRiskScore: {
      displayName: 'UnrepresentativeRiskScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Runs the unrepresentative-sample-risk screening algorithm against a sampling frame and updates the risk score and screening status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameSource: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly marginOfError: ActionParam.PrimitiveType<'double'>;

    readonly sampleSize: ActionParam.PrimitiveType<'integer'>;

    readonly screeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly unrepresentativeRiskScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the unrepresentative-sample-risk screening algorithm against a sampling frame and updates the risk score and screening status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenSamplingRepresentativeness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenSamplingRepresentativeness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the unrepresentative-sample-risk screening algorithm against a sampling frame and updates the risk score and screening status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} frameSource
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} marginOfError
 * @param {ActionParam.PrimitiveType<"integer">} sampleSize
 * @param {ActionParam.PrimitiveType<"boolean">} [screeningPassed]
 * @param {ActionParam.PrimitiveType<"double">} [unrepresentativeRiskScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenSamplingRepresentativeness extends ActionDefinition<screenSamplingRepresentativeness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenSamplingRepresentativeness';
    description: 'Runs the unrepresentative-sample-risk screening algorithm against a sampling frame and updates the risk score and screening status.';
    displayName: 'Screen Sampling Representativeness';
    modifiedEntities: {
      SamplingFrame: {
        created: true;
        modified: false;
      };
    };
    parameters: screenSamplingRepresentativeness.ParamsDefinition;
    rid: 'ri.action.screen-sampling-representativeness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-sampling-representativeness';

    signatures: screenSamplingRepresentativeness.Signatures;
  };
  apiName: 'screenSamplingRepresentativeness';
  type: 'action';
  unsanitizedApiName: 'screen-sampling-representativeness';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenSamplingRepresentativeness: screenSamplingRepresentativeness = {
  apiName: 'screenSamplingRepresentativeness',
  type: 'action',
  unsanitizedApiName: 'screen-sampling-representativeness',
  osdkMetadata: $osdkMetadata,
};
