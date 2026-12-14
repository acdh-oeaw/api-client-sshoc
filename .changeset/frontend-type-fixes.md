---
"@acdh-oeaw/api-client-sshoc": minor
---

Fix types found while comparing the client with the types of the SSHOC Marketplace frontend, checked
against the backend:

- `ItemSource.urlTemplate`, `ActorSource.urlTemplate`, `ItemRelation.inverseOf` and
  `PropertyType.groupName` are optional, they are nullable in the backend.
- `RelatedItem` is a discriminated union on `category`: related steps (`RelatedStep`) always include
  `workflowId`, other related items (`RelatedMainItem`) never do.
- `searchActors` accepts `d.email`, `d.external-identifier`, `d.name` and `d.website` params.
- `searchConcepts` accepts the `f.candidate` param.
- `SearchItemsParams` accepts the `c.actor_id` and `c.actor_role` contributor filters.
- `RelatedItem.relation` is optional: it is missing when the item is the object of a relation whose
  type has no inverse.
- `ActorHistoryEntry.actor` is required.
- `uploadMediaChunk` accepts a `filename` for the first chunk, which the API uses as the media
  file's name unless `completeMediaUpload` overrides it. Without it, chunks sent as `Blob` were
  named "blob".
