/**
 * Tool endpoints as contributor. Only uses drafts, which contributors can delete, so these tests
 * leave nothing behind.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	createTool,
	deleteTool,
	getTool,
	getTools,
	isConceptProperty,
	updateTool,
	type Config,
	type ToolInput,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	createToolInput,
	getRejection,
	getStatus,
	login,
} from "./helpers.ts";

describe("tools, public", () => {
	it("lists tools", async () => {
		const { data } = await getTools(anonymous, { perpage: 5 });

		assert.equal(data.page, 1);
		assert.equal(data.perpage, 5);
		assert.ok(data.tools.length > 0);
		for (const tool of data.tools) {
			assert.equal(tool.category, "tool-or-service");
			assert.equal(tool.status, "approved");
		}
	});

	it("reads a tool", async () => {
		const { data: list } = await getTools(anonymous, { perpage: 1 });
		const persistentId = list.tools[0]!.persistentId;

		const { data } = await getTool(anonymous, { persistentId });

		assert.equal(data.persistentId, persistentId);
		assert.equal(data.category, "tool-or-service");
	});

	it("responds with 404 for unknown tools", async () => {
		assert.equal(await getStatus(getTool(anonymous, { persistentId: "does-not-exist" })), 404);
	});
});

describe("tools, drafts as contributor", () => {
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

	it("creates, reads, updates and deletes a draft", async () => {
		const input: ToolInput = {
			...createToolInput("draft"),
			properties: [
				{
					type: { code: "mode-of-use" },
					concept: { code: "webApplication", vocabulary: { code: "invocation-type" } },
				},
				{ type: { code: "terms-of-use" }, value: "Test terms." },
			],
		};

		const { data: created } = await createTool(contributor, { body: input, draft: true });
		drafts.add(created.persistentId);
		assert.equal(created.status, "draft");
		assert.equal(created.label, input.label);
		assert.equal(created.properties.length, 2);
		assert.equal(created.properties.filter(isConceptProperty).length, 1);

		const { persistentId } = created;

		const { data: read } = await getTool(contributor, { persistentId, draft: true });
		assert.equal(read.status, "draft");

		assert.equal(await getStatus(getTool(contributor, { persistentId })), 404);
		assert.equal(await getStatus(getTool(anonymous, { persistentId })), 404);

		const { data: updated } = await updateTool(contributor, {
			persistentId,
			draft: true,
			body: { ...input, description: "Updated." },
		});
		assert.equal(updated.status, "draft");
		assert.equal(updated.persistentId, persistentId);
		assert.equal(updated.description, "Updated.");

		const { data } = await deleteTool(contributor, { persistentId, draft: true });
		assert.equal(data, undefined);
		drafts.delete(persistentId);

		assert.equal(await getStatus(getTool(contributor, { persistentId, draft: true })), 404);
	});

	it("references concepts by URI", async () => {
		const { data } = await createTool(contributor, {
			draft: true,
			body: {
				...createToolInput("concept-uri"),
				properties: [
					{
						type: { code: "mode-of-use" },
						concept: {
							uri: "https://vocabs.sshopencloud.eu/vocabularies/invocation-type/webApplication",
						},
					},
				],
			},
		});
		drafts.add(data.persistentId);

		const [property] = data.properties;
		assert.ok(property != null && isConceptProperty(property));
		assert.equal(property.concept.code, "webApplication");
	});

	it("returns field errors for invalid input", async () => {
		const body = { label: createToolInput("invalid").label } as ToolInput;

		const details = await getRejection(createTool(contributor, { body, draft: true }));

		assert.equal(details.status, 400);
		assert.deepEqual(details.fieldErrors, [
			{ code: "field.required", field: "description", message: "Description is required." },
		]);
	});
});
