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
- Empty strings in search params are dropped, also in arrays, like `null` and `undefined`. The API
  treats them as filters, e.g. `f.keyword=` matches nothing.
- `SearchItemsParams` accepts any `d.*` param, e.g. property types like `d.keyword`, and `d.status`
  accepts Solr query syntax.
- The unchanged-date marker in item diffs is documented as "0001-01-01T00:00:00Z".
