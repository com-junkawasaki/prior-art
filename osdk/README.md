<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/prior-art — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-prior-art-v1`
- **Display Name**: Prior Art Disclosure Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `priorArtDisclosureToRepositoryAnchor` -> `gov.RepositoryAnchor`, `priorArtDisclosureToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 15 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DisclosureRecord` (PK: `entityId`) — A dated defensive publication entry that establishes prior art for subject matter disclosed in the repository.
- `TechnicalDisclosure` (PK: `entityId`) — An individually-indexable sub-record within a disclosure record, representing a specific technical concept or method.
- `IntegrityManifest` (PK: `entityId`) — A SHA256 checksum manifest used to verify the integrity of disclosure artifacts.
- `SoftwareHeritageRequest` (PK: `entityId`) — A request to archive source code artifacts to the Software Heritage universal archive.
- `WaybackSnapshot` (PK: `entityId`) — An Internet Archive Wayback Machine snapshot of a published disclosure page.
- `TsaCertificate` (PK: `entityId`) — A Trusted Timestamp Authority certificate used to cryptographically timestamp disclosure artifacts.
