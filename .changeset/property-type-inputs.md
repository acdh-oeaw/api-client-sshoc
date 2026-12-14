---
"@acdh-oeaw/api-client-sshoc": minor
---

Split property type inputs, verified against the API:

- `PropertyTypeInput` (for `createPropertyType`) is a union discriminated by `type`, with `type` and
  `label` required: `allowedVocabularies` is only allowed for "concept" property types, the API
  rejects it for other types, even when empty.
- `updatePropertyType` takes the new `PropertyTypeUpdateInput`, with `label` required: the API
  replaces `label`, `groupName` and `hidden`, clearing omitted ones.
- Document that `PropertyType.allowedVocabularies` is only meaningful for "concept" property types,
  and that `searchConcepts` `types` takes codes of "concept" property types.
