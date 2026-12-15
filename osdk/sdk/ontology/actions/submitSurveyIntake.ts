import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSurveyIntake {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    questionnaireVersion: {
      displayName: 'QuestionnaireVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    surveyTitle: {
      displayName: 'SurveyTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPopulation: {
      displayName: 'TargetPopulation';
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
   * Creates a new survey intake record and initiates the polling pipeline for the specified questionnaire.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly questionnaireVersion: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly surveyTitle: ActionParam.PrimitiveType<'string'>;

    readonly targetPopulation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new survey intake record and initiates the polling pipeline for the specified questionnaire.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSurveyIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSurveyIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new survey intake record and initiates the polling pipeline for the specified questionnaire.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} questionnaireVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} surveyTitle
 * @param {ActionParam.PrimitiveType<"string">} targetPopulation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSurveyIntake extends ActionDefinition<submitSurveyIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSurveyIntake';
    description: 'Creates a new survey intake record and initiates the polling pipeline for the specified questionnaire.';
    displayName: 'Submit Survey Intake';
    modifiedEntities: {
      SurveyIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSurveyIntake.ParamsDefinition;
    rid: 'ri.action.submit-survey-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-survey-intake';

    signatures: submitSurveyIntake.Signatures;
  };
  apiName: 'submitSurveyIntake';
  type: 'action';
  unsanitizedApiName: 'submit-survey-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSurveyIntake: submitSurveyIntake = {
  apiName: 'submitSurveyIntake',
  type: 'action',
  unsanitizedApiName: 'submit-survey-intake',
  osdkMetadata: $osdkMetadata,
};
