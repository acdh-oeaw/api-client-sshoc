# @acdh-oeaw/api-client-sshoc

TypeScript client for the [SSHOC Marketplace](https://marketplace.sshopencloud.eu) API.

The types are hand-written, based on the
[SSHOC Marketplace OpenAPI document](https://marketplace-api.sshopencloud.eu/v3/api-docs) as of
2026-12-12 (snapshot in [`openapi/sshoc-marketplace.json`](./openapi/sshoc-marketplace.json)), and
adjusted where the actual API behaves differently.

## Development

Upstream API changes:

1. `pnpm run openapi:check` diffs the upstream OpenAPI document against the snapshot.
2. Adjust the types where the diff indicates changes.
3. `pnpm run test:integration` rechecks the client against the dev API (see `.env.example`).
4. `pnpm run openapi:update` updates the snapshot, then update the date above.

The "API drift" workflow runs steps 1 and 3 on demand.

The integration tests do not cover the whole client, so step 3 only rechecks part of it:

- Covered: actors, vocabularies, media, sources, collections, item comments and item sources,
  OAI-PMH and SKG; tools (including the draft lifecycle), plus creating and reading workflows and
  steps; reading datasets, publications and training materials.
- Not covered: item search and autocomplete; patch, merge, revert and version endpoints of most item
  categories; most user and auth endpoints; admin endpoints. Comments, item sources as moderator and
  the review flow are skipped without a moderator account.

Changes the OpenAPI diff points to in uncovered endpoints have to be checked against the API by
hand, or covered by new tests first.

The integration tests can also run against a local throwaway instance of the
[backend](https://github.com/SSHOC/sshoc-marketplace-backend), with `SSHOC_API_BASE_URL` set to e.g.
`http://localhost:8080`. `pnpm run test:integration:seed` first seeds it with the data the tests
expect from the dev API (property types and vocabularies, a publication, a tool with media), and
needs a moderator account. It only runs against `localhost`, and recreates property types whose type
differs from the dev API, deleting their properties.
