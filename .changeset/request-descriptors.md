---
"@acdh-oeaw/api-client-sshoc": minor
---

rewrite the client around request descriptors, add item and auth endpoints

Breaking: `createClient` and the `Items` namespace are removed. Every endpoint is a standalone,
tree-shakable function, e.g. `searchItems(config, params)`, which resolves to `{ data, headers }`
and throws on errors. Responses can be json, text, blobs, or empty. `searchItems.request(params)`
creates a serializable request descriptor, to be sent with `send(config, descriptor)` or a custom
executor. Search no longer applies client-side defaults for `order` and `perpage`.

Added: endpoints for all item categories (datasets, publications, tools, training materials,
workflows) and workflow steps, including drafts, versions, history, merges and diffs, e.g.
`getDataset`, `createWorkflow`, `createStep`, `commitToolDraft`; item relations, item sources,
comments, contributed, draft and deleted items, inbox messages; actors, actor sources and roles;
vocabularies, concepts and property types; media uploads and downloads, media sources; users,
sources, collections, EOSC OAuth sign-in, search index maintenance, SKG-IF products and OAI-PMH;
`signIn`, `getCurrentUser`; and `getErrorDetails` for reading api error responses. Fixed: `d.*`
search filters are now sent.
