# @acdh-oeaw/api-client-sshoc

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
