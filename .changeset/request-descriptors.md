---
"@acdh-oeaw/api-client-sshoc": minor
---

rewrite the client around request descriptors, add tool and auth endpoints

Breaking: `createClient` and the `Items` namespace are removed. Every endpoint is a standalone,
tree-shakable function, e.g. `searchItems(config, params)`, which resolves to `{ data, headers }`
and throws on errors. `searchItems.request(params)` creates a serializable request descriptor, to be
sent with `send(config, descriptor)` or a custom executor. Search no longer applies client-side
defaults for `order` and `perpage`.

Added: `getTools`, `getTool`, `createTool`, `updateTool`, `deleteTool`, `commitToolDraft`, `signIn`,
`getCurrentUser`, and `getErrorDetails` for reading api error responses. Fixed: `d.*` search filters
are now sent.
