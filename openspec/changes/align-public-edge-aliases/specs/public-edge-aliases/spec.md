## ADDED Requirements

### Requirement: Standard public edge aliases

The Ghost Signal Worker SHALL expose its existing health contract and branded
PNG on the estate-standard paths while retaining their original URLs.

#### Scenario: A client reads standard health and share-image paths

- **WHEN** a client requests `/api/health` or `/og.png`
- **THEN** the Worker returns the existing health schema as JSON or the existing share image bytes as PNG, respectively
