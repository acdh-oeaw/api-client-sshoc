/**
 * Item endpoints not tied to a category. Writes only use drafts (as contributor), and a test
 * item source (as moderator), which are deleted afterwards.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	createItemComment,
	createItemRelatedItem,
	createItemSource,
	createTool,
	deleteItemComment,
	deleteItemRelatedItem,
	deleteItemSource,
	deleteTool,
	getContributedItems,
	getDeletedItems,
	getDraftItems,
	getInboxMessages,
	getItemCategories,
	getItemComments,
	getItemRelation,
	getItemRelations,
	getItemSource,
	getItemSources,
	getLatestItemComments,
	getSourceItems,
	getTool,
	getTools,
	updateItemComment,
	updateItemSource,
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

describe("items, public", () => {
	it("returns item categories", async () => {
		const { data } = await getItemCategories(anonymous);
		assert.deepEqual(Object.keys(data).sort(), [
			"dataset",
			"publication",
			"step",
			"tool-or-service",
			"training-material",
			"workflow",
		]);
	});

	it("returns item relation types", async () => {
		const { data } = await getItemRelations(anonymous, { perpage: 50 });
		const codes = data.itemRelations.map((relation) => relation.code);
		assert.ok(codes.includes("relates-to"));

		const { data: relation } = await getItemRelation(anonymous, { code: "relates-to" });
		assert.equal(relation.code, "relates-to");
		assert.equal(typeof relation.inverseOf, "string");
	});

	it("returns item sources", async () => {
		const { data } = await getItemSources(anonymous);
		assert.ok(data.length > 0);
		const { data: source } = await getItemSource(anonymous, { code: data[0]!.code });
		assert.deepEqual(source, data[0]);
	});

	it("lists items harvested from a source", async () => {
		const { data: tools } = await getTools(anonymous, { perpage: 20 });
		const sourceId = tools.tools.find((tool) => tool.source != null)?.source?.id;
		assert.ok(sourceId != null, "a tool with a source");

		const { data } = await getSourceItems(anonymous, { sourceId, perpage: 2 });
		assert.ok(data.items.length > 0);
		assert.equal(typeof data.items[0]!.persistentId, "string");
	});

	it("requires authentication for comments, except the latest", async () => {
		const { data: tools } = await getTools(anonymous, { perpage: 1 });
		const persistentId = tools.tools[0]!.persistentId;

		const { data } = await getLatestItemComments(anonymous, { persistentId });
		assert.ok(Array.isArray(data));
		assert.equal(await getStatus(getItemComments(anonymous, { persistentId })), 403);
	});
});

describe("items as contributor", () => {
	let contributor: Config;
	const drafts = new Set<string>();

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
	});

	after(async () => {
		for (const persistentId of drafts) {
			await getStatus(deleteTool(contributor, { persistentId, draft: true }));
		}
	});

	it("lists own items and messages", async () => {
		const { data: contributed } = await getContributedItems(contributor, { perpage: 2 });
		assert.ok(contributed);
		assert.equal(contributed.perpage, 2);
		assert.equal((await getContributedItems(anonymous)).data, null, "null without auth");
		for (const item of contributed.items) assert.equal(typeof item.status, "string");

		const { data: drafts } = await getDraftItems(contributor, { perpage: 2, order: "label" });
		assert.equal(drafts.perpage, 2);

		const { data: messages } = await getInboxMessages(contributor);
		assert.ok(Array.isArray(messages.messages));

		const { data: deleted } = await getDeletedItems(contributor, { perpage: 1 });
		assert.equal(deleted, null, "null for non-moderators");
	});

	it("relates a draft to an item", async () => {
		const { data: subject } = await createTool(contributor, {
			body: createToolInput("relation subject"),
			draft: true,
		});
		drafts.add(subject.persistentId);
		const { data: tools } = await getTools(anonymous, { perpage: 1 });
		const object = tools.tools[0]!;

		const ids = { subjectId: subject.persistentId, objectId: object.persistentId, draft: true };
		const { data } = await createItemRelatedItem(contributor, {
			...ids,
			body: { code: "relates-to" },
		});
		assert.equal(data.subject.persistentId, subject.persistentId);
		assert.equal(data.object?.persistentId, object.persistentId);
		assert.equal(data.relation.code, "relates-to");

		const { data: related } = await getTool(contributor, {
			persistentId: subject.persistentId,
			draft: true,
		});
		assert.deepEqual(
			related.relatedItems.map((item) => item.persistentId),
			[object.persistentId],
		);

		await deleteItemRelatedItem(contributor, ids);
		const { data: unrelated } = await getTool(contributor, {
			persistentId: subject.persistentId,
			draft: true,
		});
		assert.deepEqual(unrelated.relatedItems, []);
	});

	it("does not allow comments on drafts", async () => {
		const { data: tool } = await createTool(contributor, {
			body: createToolInput("draft comments"),
			draft: true,
		});
		drafts.add(tool.persistentId);

		const details = await getRejection(
			createItemComment(contributor, {
				persistentId: tool.persistentId,
				body: { body: "Test comment." },
			}),
		);
		assert.equal(details.status, 400);
	});
});

describe("comments", { skip: moderatorCredentials == null }, () => {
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

	it("comments on suggested items", async () => {
		/** Comments need an active item which is not a draft, i.e. a suggested one. */
		const { data: tool } = await createTool(contributor, { body: createToolInput("comments") });
		items.add(tool.persistentId);
		assert.equal(tool.status, "suggested");
		const { persistentId } = tool;

		const { data: comment } = await createItemComment(contributor, {
			persistentId,
			body: { body: "Test comment." },
		});
		assert.equal(comment.body, "Test comment.");
		assert.equal(comment.creator.username, contributorCredentials.username);

		const { data: updated } = await updateItemComment(contributor, {
			persistentId,
			id: comment.id,
			body: { body: "Updated test comment." },
		});
		assert.equal(updated.body, "Updated test comment.");

		const { data: comments } = await getItemComments(contributor, { persistentId });
		assert.deepEqual(
			comments.map((comment) => comment.body),
			["Updated test comment."],
		);

		await deleteItemComment(contributor, { persistentId, id: comment.id });
		const { data: none } = await getItemComments(contributor, { persistentId });
		assert.deepEqual(none, []);
	});
});

describe("item sources as moderator", { skip: moderatorCredentials == null }, () => {
	let moderator: Config;
	const code = `api-client-sshoc-test-${String(Date.now())}`;
	const codes = new Set<string>();

	before(async () => {
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		for (const code of codes) {
			await getStatus(deleteItemSource(moderator, { code }));
		}
	});

	it("creates, updates and deletes an item source", async () => {
		const { data: created } = await createItemSource(moderator, {
			body: {
				code,
				label: "api-client-sshoc test",
				urlTemplate: "https://example.org/{source-item-id}",
			},
		});
		codes.add(code);
		assert.equal(created.code, code);

		const { data: updated } = await updateItemSource(moderator, {
			code,
			body: { code, label: "api-client-sshoc test, updated" },
		});
		assert.equal(updated.label, "api-client-sshoc test, updated");

		await deleteItemSource(moderator, { code });
		codes.delete(code);
		assert.equal(await getStatus(getItemSource(anonymous, { code })), 404);
	});
});
