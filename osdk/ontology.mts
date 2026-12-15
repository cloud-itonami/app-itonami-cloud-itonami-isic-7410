import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7410 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDesignProjectIntake = defineObject({
  apiName: "DesignProjectIntake",
  displayName: "Design Project Intake",
  pluralDisplayName: "Design Project Intakes",
  description: "A new design engagement submitted to the studio for triage and scoping.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectTitle: str(),
    submitterName: str(),
    submittedAt: ts(),
    estimatedHours: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStandardsEvidenceRecord = defineObject({
  apiName: "StandardsEvidenceRecord",
  displayName: "Professional Standards Evidence",
  pluralDisplayName: "Professional Standards Evidences",
  description: "Assessment record verifying a design professional's compliance with ISIC 7410 professional-standards criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    scoreValue: dbl(),
    verifiedAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpConflictScreening = defineObject({
  apiName: "IpConflictScreening",
  displayName: "IP / Licensing Conflict Screening",
  pluralDisplayName: "IP / Licensing Conflict Screenings",
  description: "Screening record that checks for intellectual-property or licensing conflicts before deliverable release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conflictCategory: str(),
    severityLevel: int(),
    screenedAt: ts(),
    hasBlockingConflict: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliverableRelease = defineObject({
  apiName: "DeliverableRelease",
  displayName: "Deliverable Release",
  pluralDisplayName: "Deliverable Releases",
  description: "Final release record for a completed design deliverable, gated by standards and IP screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseVersion: str(),
    releasedAt: ts(),
    totalDesignHours: int(),
    isPublicRelease: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignProfessional = defineObject({
  apiName: "DesignProfessional",
  displayName: "Design Professional",
  pluralDisplayName: "Design Professionals",
  description: "A licensed design professional registered with the studio actor for standards assessment and engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    professionalName: str(),
    licenseNumber: str(),
    registeredAt: ts(),
    activeEngagements: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditEntry = defineObject({
  apiName: "GovernanceAuditEntry",
  displayName: "Governance Audit Entry",
  pluralDisplayName: "Governance Audit Entrys",
  description: "Immutable audit-ledger entry recording a governance decision or state transition in the design-delivery pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionPerformed: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeAssignedToProfessional = defineLink({
  apiName: "intakeAssignedToProfessional",
  one: {
    object: objDesignProjectIntake,
    metadata: {
      apiName: "assignedIntakes",
      displayName: "assignedIntakes",
      pluralDisplayName: "assignedIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignProfessional,
    metadata: {
      apiName: "assignedProfessional",
      displayName: "assignedProfessional",
      pluralDisplayName: "assignedProfessional",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfessionalProvidesEvidence = defineLink({
  apiName: "professionalProvidesEvidence",
  one: {
    object: objDesignProfessional,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStandardsEvidenceRecord,
    metadata: {
      apiName: "professional",
      displayName: "professional",
      pluralDisplayName: "professional",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeScreenedForConflicts = defineLink({
  apiName: "intakeScreenedForConflicts",
  one: {
    object: objDesignProjectIntake,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpConflictScreening,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeReleasedAsDeliverable = defineLink({
  apiName: "intakeReleasedAsDeliverable",
  one: {
    object: objDesignProjectIntake,
    metadata: {
      apiName: "deliverableReleases",
      displayName: "deliverableReleases",
      pluralDisplayName: "deliverableReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverableRelease,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseAuditedByEntry = defineLink({
  apiName: "releaseAuditedByEntry",
  one: {
    object: objDeliverableRelease,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "release",
      displayName: "release",
      pluralDisplayName: "release",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitProjectIntake = defineCreateObjectAction({
  objectType: objDesignProjectIntake,
  apiName: "submit-project-intake",
  displayName: "Submit Project Intake",
  description: "Creates a new design project intake record and triggers triage routing to an available design professional.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectTitle: reqStr(),
    submitterName: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStandardsEvidence = defineCreateObjectAction({
  objectType: objStandardsEvidenceRecord,
  apiName: "verify-standards-evidence",
  displayName: "Verify Standards Evidence",
  description: "Re-evaluates a professional standards evidence record against current ISIC 7410 compliance criteria and updates the compliance flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    scoreValue: reqDbl(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunIpConflictScreening = defineCreateObjectAction({
  objectType: objIpConflictScreening,
  apiName: "run-ip-conflict-screening",
  displayName: "Run IP Conflict Screening",
  description: "Initiates an intellectual-property and licensing conflict check for a design project and records the screening outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conflictCategory: reqStr(),
    severityLevel: reqInt(),
    screenedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseDeliverable = defineCreateObjectAction({
  objectType: objDeliverableRelease,
  apiName: "release-deliverable",
  displayName: "Release Deliverable",
  description: "Publishes a completed design deliverable after confirming all standards evidence and IP screening gates have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    releasedAt: reqTs(),
    totalDesignHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceAudit = defineCreateObjectAction({
  objectType: objGovernanceAuditEntry,
  apiName: "record-governance-audit",
  displayName: "Record Governance Audit",
  description: "Appends an immutable entry to the governance audit ledger capturing a state transition or approval decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionPerformed: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
