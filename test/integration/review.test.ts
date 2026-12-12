/**
 * Review flow: contributor submits a draft, moderator accepts or rejects it. Requires a moderator
 * account (`SSHOC_API_MODERATOR_USER`), skipped otherwise.
 *
 * Cleans up as moderator, but deleted items stay in the database (inactive, responding with 404).
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	commitToolDraft,
	createTool,
	deleteTool,
	getTool,
	updateTool,
	type Config,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	createToolInput,
	deleteToolCompletely,
	getRejection,
	getStatus,
	login,
	moderatorCredentials,
} from "./helpers.ts";

describe("review flow", { skip: moderatorCredentials == null }, () => {
	let contributor: Config;
	let moderator: Config;
	const items = new Set<string>();

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		for (const persistentId of items) {
			await deleteToolCompletely(moderator, persistentId);
		}
	});

	/** Contributor creates a draft, and submits it for review. */
	async function submit(name: string) {
		const input = createToolInput(name);
		const { data: draft } = await createTool(contributor, { body: input, draft: true });
		items.add(draft.persistentId);

		const { data } = await commitToolDraft(contributor, { persistentId: draft.persistentId });
		assert.equal(data.status, "suggested");

		return { input, persistentId: draft.persistentId };
	}

	it("hides drafts from moderators", async () => {
		const { data } = await createTool(contributor, {
			body: createToolInput("draft-hidden"),
			draft: true,
		});

		try {
			const status = await getStatus(
				getTool(moderator, { persistentId: data.persistentId, approved: false }),
			);
			assert.equal(status, 404);
		} finally {
			await deleteTool(contributor, { persistentId: data.persistentId, draft: true });
		}
	});

	it("submits drafts for review", async () => {
		const { persistentId } = await submit("submit");

		assert.equal(await getStatus(commitToolDraft(contributor, { persistentId })), 404);
		assert.equal(await getStatus(getTool(anonymous, { persistentId })), 404);
		assert.equal(await getStatus(getTool(contributor, { persistentId })), 404);

		const { data } = await getTool(moderator, { persistentId, approved: false });
		assert.equal(data.status, "suggested");
	});

	it("does not allow contributors to accept or delete suggested items", async () => {
		const { input, persistentId } = await submit("contributor-permissions");

		assert.equal(
			await getStatus(updateTool(contributor, { persistentId, approved: true, body: input })),
			304,
		);

		const details = await getRejection(deleteTool(contributor, { persistentId }));

		assert.equal(details.status, 403);
		assert.match(details.message ?? "", /not a moderator/);
	});

	it("accepts suggested items", async () => {
		const { input, persistentId } = await submit("accept");

		const { data } = await updateTool(moderator, { persistentId, body: input });
		assert.equal(data.status, "approved");

		const { data: published } = await getTool(anonymous, { persistentId });
		assert.equal(published.status, "approved");
	});

	it("rejects suggested items", async () => {
		const { persistentId } = await submit("reject");

		await deleteTool(moderator, { persistentId });

		const { data } = await getTool(contributor, { persistentId, approved: false });
		assert.equal(data.status, "disapproved");
		assert.equal(await getStatus(getTool(anonymous, { persistentId })), 404);
	});
});
