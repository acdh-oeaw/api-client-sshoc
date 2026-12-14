---
"@acdh-oeaw/api-client-sshoc": minor
---

Fix types and docs found while reviewing the client against the backend, verified against a local
instance:

- Add `updateCollectionRecommended`, to set whether a collection is recommended (as moderator).
- `CollectionThumbnail` only includes `mediaId`, `caption` and `concept`, not media details.
- `MediaDetails.mimeType` is optional, it is missing when the API cannot determine it.
- `getContributedItems` responds with `null` without authentication.
- Document that contributors' publication drafts cannot be deleted, that `deletePublicationVersion`
  requires the "moderator" role, and that `importMedia` stores a reference, and responds with `null`
  when the API cannot reach the URL.
