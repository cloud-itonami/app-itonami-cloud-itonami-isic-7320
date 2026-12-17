import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSurveyIntake = defineObject({
  apiName: "SurveyIntake",
  displayName: "Survey Intake",
  pluralDisplayName: "Survey Intakes",
  description: "A submitted survey request or questionnaire definition entering the polling pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyTitle: str(),
    questionnaireVersion: str(),
    targetPopulation: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSamplingFrame = defineObject({
  apiName: "SamplingFrame",
  displayName: "Sampling Frame",
  pluralDisplayName: "Sampling Frames",
  description: "The population frame and sample-design parameters used for a survey, including representativeness checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameSource: str(),
    sampleSize: int(),
    marginOfError: dbl(),
    unrepresentativeRiskScore: dbl(),
    screeningPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceAssessment = defineObject({
  apiName: "EvidenceAssessment",
  displayName: "Evidence Assessment",
  pluralDisplayName: "Evidence Assessments",
  description: "An assessment of market-research professional standards compliance for a survey's methodology and findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardsFramework: str(),
    complianceScore: dbl(),
    findings: str(),
    assessedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFindingsReport = defineObject({
  apiName: "FindingsReport",
  displayName: "Findings Report",
  pluralDisplayName: "Findings Reports",
  description: "A published research report containing survey results, methodology, and conclusions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    publicationDate: ts(),
    distributionChannels: str(),
    dataSovereigntyVerified: bool(),
    reportFormat: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPollingOperator = defineObject({
  apiName: "PollingOperator",
  displayName: "Polling Operator",
  pluralDisplayName: "Polling Operators",
  description: "A licensed research operator or entity authorized to conduct market-research surveys under ISIC 7320.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    jurisdiction: str(),
    registeredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedger = defineObject({
  apiName: "GovernanceLedger",
  displayName: "Governance Ledger",
  pluralDisplayName: "Governance Ledgers",
  description: "An immutable audit trail of governance decisions, governor interventions, and compliance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    governorId: str(),
    loggedAt: ts(),
    isImmutable: bool(),
    decisionRationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurveyIntakeHasSamplingFrame = defineLink({
  apiName: "surveyIntakeHasSamplingFrame",
  one: {
    object: objSurveyIntake,
    metadata: {
      apiName: "samplingFrames",
      displayName: "samplingFrames",
      pluralDisplayName: "samplingFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSamplingFrame,
    metadata: {
      apiName: "surveyIntake",
      displayName: "surveyIntake",
      pluralDisplayName: "surveyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSamplingFrameAssessedByEvidence = defineLink({
  apiName: "samplingFrameAssessedByEvidence",
  one: {
    object: objSamplingFrame,
    metadata: {
      apiName: "evidenceAssessments",
      displayName: "evidenceAssessments",
      pluralDisplayName: "evidenceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceAssessment,
    metadata: {
      apiName: "samplingFrame",
      displayName: "samplingFrame",
      pluralDisplayName: "samplingFrame",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceAssessmentSupportsReport = defineLink({
  apiName: "evidenceAssessmentSupportsReport",
  one: {
    object: objEvidenceAssessment,
    metadata: {
      apiName: "findingsReports",
      displayName: "findingsReports",
      pluralDisplayName: "findingsReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFindingsReport,
    metadata: {
      apiName: "evidenceAssessment",
      displayName: "evidenceAssessment",
      pluralDisplayName: "evidenceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPollingOperatorConductsSurvey = defineLink({
  apiName: "pollingOperatorConductsSurvey",
  one: {
    object: objPollingOperator,
    metadata: {
      apiName: "surveyIntakes",
      displayName: "surveyIntakes",
      pluralDisplayName: "surveyIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyIntake,
    metadata: {
      apiName: "pollingOperator",
      displayName: "pollingOperator",
      pluralDisplayName: "pollingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceLedgerTracksEntity = defineLink({
  apiName: "governanceLedgerTracksEntity",
  one: {
    object: objGovernanceLedger,
    metadata: {
      apiName: "trackedFindingsReports",
      displayName: "trackedFindingsReports",
      pluralDisplayName: "trackedFindingsReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFindingsReport,
    metadata: {
      apiName: "governanceLedger",
      displayName: "governanceLedger",
      pluralDisplayName: "governanceLedger",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitSurveyIntake = defineCreateObjectAction({
  objectType: objSurveyIntake,
  apiName: "submit-survey-intake",
  displayName: "Submit Survey Intake",
  description: "Creates a new survey intake record and initiates the polling pipeline for the specified questionnaire.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyTitle: reqStr(),
    questionnaireVersion: reqStr(),
    targetPopulation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenSamplingRepresentativeness = defineCreateObjectAction({
  objectType: objSamplingFrame,
  apiName: "screen-sampling-representativeness",
  displayName: "Screen Sampling Representativeness",
  description: "Runs the unrepresentative-sample-risk screening algorithm against a sampling frame and updates the risk score and screening status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameSource: reqStr(),
    sampleSize: reqInt(),
    marginOfError: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductEvidenceAssessment = defineCreateObjectAction({
  objectType: objEvidenceAssessment,
  apiName: "conduct-evidence-assessment",
  displayName: "Conduct Evidence Assessment",
  description: "Initiates a professional-standards compliance assessment for a survey's methodology and generates a compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardsFramework: reqStr(),
    complianceScore: reqDbl(),
    findings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishFindingsReport = defineCreateObjectAction({
  objectType: objFindingsReport,
  apiName: "publish-findings-report",
  displayName: "Publish Findings Report",
  description: "Publishes a completed findings report to designated distribution channels after governance approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    publicationDate: reqTs(),
    distributionChannels: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPollingOperator = defineCreateObjectAction({
  objectType: objPollingOperator,
  apiName: "verify-polling-operator",
  displayName: "Verify Polling Operator",
  description: "Validates a polling operator's license credentials and jurisdiction, updating verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceLedgerEntry = defineCreateObjectAction({
  objectType: objGovernanceLedger,
  apiName: "append-governance-ledger-entry",
  displayName: "Append Governance Ledger Entry",
  description: "Appends an immutable audit entry to the governance ledger recording a governor decision or compliance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    governorId: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
