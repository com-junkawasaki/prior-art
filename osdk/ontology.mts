import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDisclosureRecord = defineObject({
  apiName: "DisclosureRecord",
  displayName: "Disclosure Record",
  pluralDisplayName: "Disclosure Records",
  description: "A dated defensive publication entry that establishes prior art for subject matter disclosed in the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureId: str(),
    subject: str(),
    publicationDateUtc: ts(),
    fixedReposCount: int(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicalDisclosure = defineObject({
  apiName: "TechnicalDisclosure",
  displayName: "Technical Disclosure",
  pluralDisplayName: "Technical Disclosures",
  description: "An individually-indexable sub-record within a disclosure record, representing a specific technical concept or method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tdCommonsId: str(),
    title: str(),
    sequenceNumber: int(),
    hasMarkdownSource: bool(),
    hasPdfRender: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityManifest = defineObject({
  apiName: "IntegrityManifest",
  displayName: "Integrity Manifest",
  pluralDisplayName: "Integrity Manifests",
  description: "A SHA256 checksum manifest used to verify the integrity of disclosure artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestType: str(),
    checksumAlgorithm: str(),
    entryCount: int(),
    lastVerifiedUtc: ts(),
    verificationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoftwareHeritageRequest = defineObject({
  apiName: "SoftwareHeritageRequest",
  displayName: "Software Heritage Save Request",
  pluralDisplayName: "Software Heritage Save Requests",
  description: "A request to archive source code artifacts to the Software Heritage universal archive.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestId: str(),
    originUrl: str(),
    archiveStatus: str(),
    submittedUtc: ts(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaybackSnapshot = defineObject({
  apiName: "WaybackSnapshot",
  displayName: "Wayback Snapshot",
  pluralDisplayName: "Wayback Snapshots",
  description: "An Internet Archive Wayback Machine snapshot of a published disclosure page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotUrl: str(),
    captureTimestamp: ts(),
    httpStatus: int(),
    isAvailable: bool(),
    archiveOrgId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsaCertificate = defineObject({
  apiName: "TsaCertificate",
  displayName: "TSA Certificate",
  pluralDisplayName: "TSA Certificates",
  description: "A Trusted Timestamp Authority certificate used to cryptographically timestamp disclosure artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateId: str(),
    issuerName: str(),
    issuedUtc: ts(),
    expiresUtc: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsTechnicalDisclosure = defineLink({
  apiName: "containsTechnicalDisclosure",
  one: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "technicalDisclosures",
      displayName: "technicalDisclosures",
      pluralDisplayName: "technicalDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicalDisclosure,
    metadata: {
      apiName: "parentDisclosure",
      displayName: "parentDisclosure",
      pluralDisplayName: "parentDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByManifest = defineLink({
  apiName: "verifiedByManifest",
  one: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "integrityManifests",
      displayName: "integrityManifests",
      pluralDisplayName: "integrityManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityManifest,
    metadata: {
      apiName: "verifiedDisclosure",
      displayName: "verifiedDisclosure",
      pluralDisplayName: "verifiedDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArchivedViaHeritage = defineLink({
  apiName: "archivedViaHeritage",
  one: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "heritageRequests",
      displayName: "heritageRequests",
      pluralDisplayName: "heritageRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareHeritageRequest,
    metadata: {
      apiName: "archivedDisclosure",
      displayName: "archivedDisclosure",
      pluralDisplayName: "archivedDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshottedByWayback = defineLink({
  apiName: "snapshottedByWayback",
  one: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "waybackSnapshots",
      displayName: "waybackSnapshots",
      pluralDisplayName: "waybackSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaybackSnapshot,
    metadata: {
      apiName: "snapshottedDisclosure",
      displayName: "snapshottedDisclosure",
      pluralDisplayName: "snapshottedDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTimestampedByCertificate = defineLink({
  apiName: "timestampedByCertificate",
  one: {
    object: objTechnicalDisclosure,
    metadata: {
      apiName: "tsaCertificates",
      displayName: "tsaCertificates",
      pluralDisplayName: "tsaCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsaCertificate,
    metadata: {
      apiName: "timestampedDisclosure",
      displayName: "timestampedDisclosure",
      pluralDisplayName: "timestampedDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "priorArtDisclosureToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "priorArtDisclosureGovernedRecords",
      displayName: "priorArtDisclosureGovernedRecords",
      pluralDisplayName: "priorArtDisclosureGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "priorArtDisclosureToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "priorArtDisclosureDomainItems",
      displayName: "priorArtDisclosureDomainItems",
      pluralDisplayName: "priorArtDisclosureDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishDisclosure = defineCreateObjectAction({
  objectType: objDisclosureRecord,
  apiName: "publish-disclosure",
  displayName: "Publish Disclosure",
  description: "Marks a disclosure record as published and triggers site index generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureId: reqStr(),
    subject: reqStr(),
    publicationDateUtc: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyIntegrity = defineCreateObjectAction({
  objectType: objIntegrityManifest,
  apiName: "verify-integrity",
  displayName: "Verify Integrity",
  description: "Runs SHA256 verification against all files listed in the manifest and updates verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestType: reqStr(),
    checksumAlgorithm: reqStr(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitHeritageRequest = defineCreateObjectAction({
  objectType: objSoftwareHeritageRequest,
  apiName: "submit-heritage-request",
  displayName: "Submit Heritage Request",
  description: "Creates and submits a Software Heritage archive request for the disclosure's source code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestId: reqStr(),
    originUrl: reqStr(),
    archiveStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureWaybackSnapshot = defineCreateObjectAction({
  objectType: objWaybackSnapshot,
  apiName: "capture-wayback-snapshot",
  displayName: "Capture Wayback Snapshot",
  description: "Requests an Internet Archive snapshot of the published disclosure page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotUrl: reqStr(),
    captureTimestamp: reqTs(),
    httpStatus: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestTsaTimestamp = defineCreateObjectAction({
  objectType: objTsaCertificate,
  apiName: "request-tsa-timestamp",
  displayName: "Request TSA Timestamp",
  description: "Submits a technical disclosure artifact to a Trusted Timestamp Authority for cryptographic timestamping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateId: reqStr(),
    issuerName: reqStr(),
    issuedUtc: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
