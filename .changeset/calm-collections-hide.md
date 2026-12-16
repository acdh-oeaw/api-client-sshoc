---
"@acdh-oeaw/api-client-sshoc": minor
---

Follow the collection and date changes in the backend
(https://github.com/SSHOC/sshoc-marketplace-backend/pull/648), verified against the API:

- Add `CollectionItem.category`, the category code.
- Document that collections which are not visible can only be read by their owner and moderators,
  and cannot be recommended.
- Document that `deleteActor` fails for contributors of collections, unless using `force`.
- Document that a missing `source` or `thumbnail` in `ItemDiff` is either unchanged or removed, and
  that `lastInfoUpdate` is never marked as unchanged.
