---
"@acdh-oeaw/api-client-sshoc": minor
---

Follow the collection changes in the backend
(https://github.com/SSHOC/sshoc-marketplace-backend/pull/665), verified against the API:

- Add `addCollectionItem` and `removeCollectionItem`.
- Add the `suggested` param to `getCollection`: pending suggestions are no longer returned with the
  approved items, only with `suggested: true`, for the owner and moderators.
- Add `owner` and `suggestionsCount` to collections, and `suggestedBy` and `suggestedAt` to pending
  suggestions.
- Add `owner`, `recommended` and `visible` to collection search results, and the `recommended` param
  to `searchCollections`.
- Remove `containedItems` from the `updateCollection` body: updating no longer changes items. Fix
  its return type, the response does not include `collectionItems`.
- Document the error responses of `suggestCollectionItem` and `reviewCollectionSuggestion`.
