# @acdh-oeaw/api-client-sshoc

## 0.7.0

### Minor Changes

- [#18](https://github.com/acdh-oeaw/api-client-sshoc/pull/18)
  [`72ecfb0`](https://github.com/acdh-oeaw/api-client-sshoc/commit/72ecfb07db04f3ba977407b5d7a25aaea2fcefa0)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Follow the collection and date changes
  in the backend (https://github.com/SSHOC/sshoc-marketplace-backend/pull/648), verified against the
  API:

  - Add `CollectionItem.category`, the category code.
  - Document that collections which are not visible can only be read by their owner and moderators,
    and cannot be recommended.
  - Document that `deleteActor` fails for contributors of collections, unless using `force`.
  - Document that a missing `source` or `thumbnail` in `ItemDiff` is either unchanged or removed,
    and that `lastInfoUpdate` is never marked as unchanged.

- [#16](https://github.com/acdh-oeaw/api-client-sshoc/pull/16)
  [`4af2b14`](https://github.com/acdh-oeaw/api-client-sshoc/commit/4af2b14432bafa98a45d9b1378433b5f7ca7f1d6)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Narrow `ItemDiff`, verified against the
  API: unchanged `description`, `label`, `source` and `thumbnail` are missing, and never `null`.
  Unchanged dates are documented as "0001-01-01T00:00:00Z".

## 0.6.0

### Minor Changes

- [#14](https://github.com/acdh-oeaw/api-client-sshoc/pull/14)
  [`d9a414f`](https://github.com/acdh-oeaw/api-client-sshoc/commit/d9a414f3273fc6ab73f8d584db93f113a8e9c56d)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Narrow registration and update types,
  verified against the API or its source code:

  - `OAuthRegistration.displayName` and `OAuthRegistration.email` are required: the API saves the
    user with both, before it issues the registration token.
  - `updateActorRole` and `updateActorSource` take the new `ActorRoleUpdateInput` and
    `ActorSourceUpdateInput`, with optional `code`: the API ignores it, the code in the path is
    used.
  - `SearchConcept.uri` is a `UrlString`, like in other concept types.
  - Document that `updateActor` and `updateConcept` replace the resource, clearing omitted fields,
    and how `importMedia` responds when the API cannot retrieve the URL.

## 0.5.0

### Minor Changes

- [#12](https://github.com/acdh-oeaw/api-client-sshoc/pull/12)
  [`7ebd2b3`](https://github.com/acdh-oeaw/api-client-sshoc/commit/7ebd2b33b12059aa71079450effd798ae9fe0812)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Narrow response types, verified against
  the API:

  - `User.email` is required. It is only missing in item details without the "moderator" role, so
    `informationContributor` of items is an `ItemInformationContributor`, with optional `email`.
  - `ValuePropertyType.allowedVocabularies` is always empty (`[]`), only "concept" property types
    have allowed vocabularies.
  - The property type of a `ValueProperty` is an `ItemValuePropertyType`, with optional
    `allowedVocabularies`: they are missing in item details.
  - `PropertyTypeUpdateInput` is a union discriminated by `type`: setting `allowedVocabularies`
    requires `type: "concept"`, because the API does not reject them for other types.

## 0.4.0

### Minor Changes

- [#10](https://github.com/acdh-oeaw/api-client-sshoc/pull/10)
  [`d0e4c80`](https://github.com/acdh-oeaw/api-client-sshoc/commit/d0e4c80cb024fc528fbef8a519fef3538b8380e8)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Split property type inputs, verified
  against the API:

  - `PropertyTypeInput` (for `createPropertyType`) is a union discriminated by `type`, with `type`
    and `label` required: `allowedVocabularies` is only allowed for "concept" property types, the
    API rejects it for other types, even when empty.
  - `updatePropertyType` takes the new `PropertyTypeUpdateInput`, with `label` required: the API
    replaces `label`, `groupName` and `hidden`, clearing omitted ones.
  - Document that `PropertyType.allowedVocabularies` is only meaningful for "concept" property
    types, and that `searchConcepts` `types` takes codes of "concept" property types.

## 0.3.0

### Minor Changes

- [#8](https://github.com/acdh-oeaw/api-client-sshoc/pull/8)
  [`feedcbc`](https://github.com/acdh-oeaw/api-client-sshoc/commit/feedcbcedefaceed649b91bb97eb35adaede4354)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Fix types and docs found while
  reviewing the client against the backend, verified against a local instance:

  - Add `updateCollectionRecommended`, to set whether a collection is recommended (as moderator).
  - `CollectionThumbnail` only includes `mediaId`, `caption` and `concept`, not media details.
  - `MediaDetails.mimeType` is optional, it is missing when the API cannot determine it.
  - `getContributedItems` responds with `null` without authentication.
  - Document that contributors' publication drafts cannot be deleted, that
    `deletePublicationVersion` requires the "moderator" role, and that `importMedia` stores a
    reference, and responds with `null` when the API cannot reach the URL.

## 0.2.0

### Minor Changes

- [#6](https://github.com/acdh-oeaw/api-client-sshoc/pull/6)
  [`02eb0d4`](https://github.com/acdh-oeaw/api-client-sshoc/commit/02eb0d4a9fe412b2baf5dbc2190d0c3c5d66ba56)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Fix types found while comparing the
  client with the types of the SSHOC Marketplace frontend, checked against the backend:

  - `ItemSource.urlTemplate`, `ActorSource.urlTemplate`, `ItemRelation.inverseOf` and
    `PropertyType.groupName` are optional, they are nullable in the backend.
  - `RelatedItem` is a discriminated union on `category`: related steps (`RelatedStep`) always
    include `workflowId`, other related items (`RelatedMainItem`) never do.
  - `searchActors` accepts `d.email`, `d.external-identifier`, `d.name` and `d.website` params.
  - `searchConcepts` accepts the `f.candidate` param.
  - `SearchItemsParams` accepts the `c.actor_id` and `c.actor_role` contributor filters.
  - `RelatedItem.relation` is optional: it is missing when the item is the object of a relation
    whose type has no inverse.
  - `ActorHistoryEntry.actor` is required.
  - `uploadMediaChunk` accepts a `filename` for the first chunk, which the API uses as the media
    file's name unless `completeMediaUpload` overrides it. Without it, chunks sent as `Blob` were
    named "blob".
  - Empty strings in search params are dropped, also in arrays, like `null` and `undefined`. The API
    treats them as filters, e.g. `f.keyword=` matches nothing.
  - `SearchItemsParams` accepts any `d.*` param, e.g. property types like `d.keyword`, and
    `d.status` accepts Solr query syntax.
  - The unchanged-date marker in item diffs is documented as "0001-01-01T00:00:00Z".

## 0.1.0

### Minor Changes

- [#4](https://github.com/acdh-oeaw/api-client-sshoc/pull/4)
  [`126de1c`](https://github.com/acdh-oeaw/api-client-sshoc/commit/126de1ce1c5a21da652dcf160aeed50e3be5da2c)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - rewrite the client around request
  descriptors, cover the full API

  Breaking: `createClient` and the `Items` namespace are removed. Every endpoint is a standalone,
  tree-shakable function, e.g. `searchItems(config, params)`, which resolves to `{ data, headers }`
  and throws on errors. Responses can be JSON, text, blobs, or empty. `searchItems.request(params)`
  creates a serializable request descriptor, to be sent with `send(config, descriptor)` or a custom
  `Executor`. Search no longer applies client-side defaults for `order` and `perpage`.

  Added: endpoints for all item categories (datasets, publications, tools, training materials,
  workflows) and workflow steps, including drafts, versions, history, merges and diffs, e.g.
  `getDataset`, `createWorkflow`, `createStep`, `commitToolDraft`; item relations, item sources,
  comments, contributed, draft and deleted items, inbox messages; actors, actor sources and roles;
  vocabularies, concepts and property types; media uploads and downloads, media sources; users,
  sources, collections, EOSC OAuth sign-in, search index maintenance, SKG-IF products and OAI-PMH;
  `signIn`, `getCurrentUser`; and `getErrorDetails` for reading API error responses. Fixed: `d.*`
  search filters are now sent.

## 0.0.2

### Patch Changes

- [`d53aa07`](https://github.com/acdh-oeaw/api-client-sshoc/commit/d53aa07a6176de7fb0e8a7b710140a3f6a100af1)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - add type guards for properties

## 0.0.1

### Patch Changes

- [`37f69c1`](https://github.com/acdh-oeaw/api-client-sshoc/commit/37f69c1a75d07f83d90f4d00959dc5557e698dab)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - add item search endpoints
