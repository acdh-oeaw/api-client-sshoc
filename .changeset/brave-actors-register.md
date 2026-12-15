---
"@acdh-oeaw/api-client-sshoc": minor
---

Narrow registration and update types, verified against the API or its source code:

- `OAuthRegistration.displayName` and `OAuthRegistration.email` are required: the API saves the user
  with both, before it issues the registration token.
- `updateActorRole` and `updateActorSource` take the new `ActorRoleUpdateInput` and
  `ActorSourceUpdateInput`, with optional `code`: the API ignores it, the code in the path is used.
- `SearchConcept.uri` is a `UrlString`, like in other concept types.
- Document that `updateActor` and `updateConcept` replace the resource, clearing omitted fields, and
  how `importMedia` responds when the API cannot retrieve the URL.
