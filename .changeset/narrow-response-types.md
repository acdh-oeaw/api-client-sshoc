---
"@acdh-oeaw/api-client-sshoc": minor
---

Narrow response types, verified against the API:

- `User.email` is required. It is only missing in item details without the "moderator" role, so
  `informationContributor` of items is an `ItemInformationContributor`, with optional `email`.
- `ValuePropertyType.allowedVocabularies` is always empty (`[]`), only "concept" property types have
  allowed vocabularies.
- The property type of a `ValueProperty` is an `ItemValuePropertyType`, with optional
  `allowedVocabularies`: they are missing in item details.
- `PropertyTypeUpdateInput` is a union discriminated by `type`: setting `allowedVocabularies`
  requires `type: "concept"`, because the API does not reject them for other types.
