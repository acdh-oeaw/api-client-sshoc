/**
 * Source, user, collection, SKG and OAI-PMH endpoints. Test sources and collections are deleted
 * afterwards.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	addCollectionItem,
	createCollection,
	createSource,
	deleteCollection,
	deleteSource,
	getCollection,
	getCollections,
	getCurrentUser,
	getOaiPmh,
	getSkgProduct,
	getSkgProducts,
	getSource,
	getSources,
	getTool,
	getToolHistory,
	getToolInformationContributors,
	getTools,
	getUser,
	getUsers,
	removeCollectionItem,
	reviewCollectionSuggestion,
	searchCollections,
	suggestCollectionItem,
	updateCollection,
	updateCollectionRecommended,
	updateSource,
	uploadMedia,
	type Config,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	getStatus,
	labelPrefix,
	login,
	moderatorCredentials,
} from "./helpers.ts";

describe("sources, SKG and OAI-PMH, public", () => {
	it("lists and reads sources", async () => {
		const { data } = await getSources(anonymous, { perpage: 2, order: "name" });
		assert.ok(data.sources.length > 0);
		const { data: source } = await getSource(anonymous, { id: data.sources[0]!.id });
		assert.equal(source.id, data.sources[0]!.id);
	});

	it("returns SKG products", async () => {
		const { data } = await getSkgProducts(anonymous, { page_size: 1 });
		assert.equal(data["@graph"].length, 1);
		const product = data["@graph"][0]!;
		assert.equal(product.entity_type, "product");
		assert.ok(data.meta.part_of?.total_items != null);

		const persistentId = product.local_identifier.split("/").at(-1)!;
		const { data: single } = await getSkgProduct(anonymous, { identifier: persistentId });
		assert.equal(single["@graph"][0]?.local_identifier, product.local_identifier);
	});

	it("responds to OAI-PMH requests", async () => {
		const { data } = await getOaiPmh(anonymous, { verb: "Identify" });
		assert.match(data, /<Identify>/);
	});
});

describe("users", { skip: moderatorCredentials == null }, () => {
	it("lists and reads users as moderator", async () => {
		const moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
		const { data } = await getUsers(moderator, { perpage: 2, order: "username" });
		assert.equal(data.users.length, 2);
		const { data: user } = await getUser(moderator, { id: data.users[0]!.id });
		assert.equal(user.id, data.users[0]!.id);
		assert.equal(typeof user.email, "string");
	});

	it("only omits emails in item details, except for moderators", async () => {
		const moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
		const { data } = await getTools(anonymous, { perpage: 1 });
		const { persistentId } = data.tools[0]!;

		const { data: tool } = await getTool(anonymous, { persistentId });
		assert.equal(tool.informationContributor.email, undefined);
		const { data: asModerator } = await getTool(moderator, { persistentId });
		assert.equal(typeof asModerator.informationContributor.email, "string");

		/** See https://github.com/SSHOC/sshoc-marketplace-backend/issues/657. */
		const { data: history } = await getToolHistory(anonymous, { persistentId });
		assert.equal(typeof history[0]!.informationContributor.email, "string");
		const { data: contributors } = await getToolInformationContributors(anonymous, {
			persistentId,
		});
		assert.equal(typeof contributors[0]!.email, "string");
	});

	it("does not allow contributors to list users", async () => {
		const contributor = await login(
			contributorCredentials.username,
			contributorCredentials.password,
		);
		assert.equal(await getStatus(getUsers(contributor)), 403);
	});
});

describe("sources as moderator", { skip: moderatorCredentials == null }, () => {
	let moderator: Config;
	const sources = new Set<number>();

	before(async () => {
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		for (const id of sources) await getStatus(deleteSource(moderator, { id }));
	});

	it("creates, updates and deletes a source", async () => {
		const url = `https://example.org/api-client-sshoc-test-${String(Date.now())}`;
		const { data: source } = await createSource(moderator, {
			body: { label: `${labelPrefix} source`, url, urlTemplate: `${url}/{source-item-id}` },
		});
		sources.add(source.id);
		assert.equal(source.url, url);

		const { data: updated } = await updateSource(moderator, {
			id: source.id,
			body: {
				label: `${labelPrefix} source, updated`,
				url,
				urlTemplate: `${url}/{source-item-id}`,
			},
		});
		assert.equal(updated.label, `${labelPrefix} source, updated`);

		await deleteSource(moderator, { id: source.id });
		sources.delete(source.id);
		assert.equal(await getStatus(getSource(anonymous, { id: source.id })), 404);
	});
});

describe("collections", { skip: moderatorCredentials == null }, () => {
	let contributor: Config;
	let moderator: Config;
	const collections = new Set<number>();

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		for (const id of collections) await getStatus(deleteCollection(contributor, { id }));
	});

	it("creates collections, and reviews suggestions", async () => {
		const { data: tools } = await getTools(anonymous, { perpage: 3 });
		const [first, second, third] = tools.tools.map((tool) => tool.persistentId) as [
			string,
			string,
			string,
		];
		const body = {
			title: `${labelPrefix} collection`,
			description: "Created by the api-client-sshoc integration tests, will be deleted.",
			visible: true,
		};

		const { data: collection } = await createCollection(contributor, {
			body: { ...body, containedItems: [first] },
		});
		collections.add(collection.id);
		const { id } = collection;
		assert.deepEqual(
			collection.collectionItems.items.map((item) => item.persistentId),
			[first],
		);
		assert.equal(collection.collectionItems.items[0]!.category, "tool-or-service");
		assert.equal(collection.owner.username, contributorCredentials.username);
		assert.equal(collection.suggestionsCount, 0);

		const { data: owned } = await getCollections(contributor, { readMode: "OWNED_BY_CALLER" });
		assert.ok(owned.collections.some((collection) => collection.id === id));

		const { data: results } = await searchCollections(anonymous, { q: labelPrefix });
		assert.ok(Array.isArray(results.collections));

		await suggestCollectionItem(moderator, {
			id,
			body: { itemPersistentId: second, comment: "Test suggestion." },
		});
		assert.equal(
			await getStatus(suggestCollectionItem(moderator, { id, body: { itemPersistentId: second } })),
			400,
		);
		/** Pending suggestions are only returned with `suggested: true`, to the owner and moderators. */
		const { data: withoutSuggestions } = await getCollection(anonymous, { id });
		assert.equal(withoutSuggestions.suggestionsCount, 1);
		assert.deepEqual(
			withoutSuggestions.collectionItems.items.map((item) => item.persistentId),
			[first],
		);
		assert.equal(await getStatus(getCollection(anonymous, { id, suggested: true })), 403);
		const { data: suggested } = await getCollection(contributor, { id, suggested: true });
		assert.equal(suggested.collectionItems.hits, 1);
		const suggestion = suggested.collectionItems.items[0];
		assert.equal(suggestion?.persistentId, second);
		assert.equal(suggestion.suggested, true);
		assert.equal(suggestion.comment, "Test suggestion.");
		assert.equal(suggestion.suggestedBy?.username, moderatorCredentials!.username);
		assert.ok(suggestion.suggestedAt != null);
		assert.equal(
			await getStatus(
				reviewCollectionSuggestion(moderator, {
					id,
					suggestionId: collection.collectionItems.items[0]!.id,
					body: { action: "REJECT" },
				}),
			),
			400,
		);

		await reviewCollectionSuggestion(contributor, {
			id,
			suggestionId: suggestion.id,
			body: { action: "APPROVE" },
		});
		const { data: approved } = await getCollection(anonymous, { id });
		const items = new Map(
			approved.collectionItems.items.map((item) => [item.persistentId, item.suggested]),
		);
		assert.deepEqual(
			items,
			new Map([
				[first, false],
				[second, false],
			]),
		);

		const { data: added } = await addCollectionItem(contributor, {
			id,
			body: { persistentId: third },
		});
		assert.ok(added.collectionItems.items.some((item) => item.persistentId === third));
		assert.equal(
			await getStatus(addCollectionItem(contributor, { id, body: { persistentId: third } })),
			400,
		);
		const { data: removed } = await removeCollectionItem(contributor, { id, persistentId: third });
		assert.ok(!removed.collectionItems.items.some((item) => item.persistentId === third));
		assert.equal(
			await getStatus(removeCollectionItem(contributor, { id, persistentId: third })),
			404,
		);

		const { data: updated } = await updateCollection(contributor, {
			id,
			body: { ...body, visible: false },
		});
		assert.equal(updated.visible, false);
		/** Updating does not change items, and does not return them. */
		const { data: hidden } = await getCollection(contributor, { id });
		assert.deepEqual(
			new Set(hidden.collectionItems.items.map((item) => item.persistentId)),
			new Set([first, second]),
		);
		/** Invisible collections are not listed, and can only be read by the owner and moderators. */
		const { data: listed } = await getCollections(anonymous, { perpage: 100 });
		assert.ok(!listed.collections.some((collection) => collection.id === id));
		assert.equal(await getStatus(getCollection(anonymous, { id })), 404);
		assert.equal(await getStatus(getCollection(contributor, { id })), 200);
		assert.equal(await getStatus(getCollection(moderator, { id })), 200);
		assert.equal(
			await getStatus(updateCollectionRecommended(moderator, { id, body: { recommended: true } })),
			400,
		);

		await deleteCollection(contributor, { id });
		collections.delete(id);
		assert.equal(await getStatus(getCollection(contributor, { id })), 404);
	});

	it("references thumbnails, and sets the recommended flag as moderator", async () => {
		/** 1x1 transparent png. */
		const png = Uint8Array.from(
			atob(
				"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
			),
			(char) => char.charCodeAt(0),
		);
		const { data: media } = await uploadMedia(contributor, {
			file: new Blob([png], { type: "image/png" }),
			filename: "api-client-sshoc-test.png",
		});

		const { data: collection } = await createCollection(contributor, {
			body: {
				title: `${labelPrefix} collection`,
				description: "Created by the api-client-sshoc integration tests, will be deleted.",
				thumbnail: { info: { mediaId: media.mediaId }, caption: "Test caption." },
				visible: true,
			},
		});
		collections.add(collection.id);
		const { id } = collection;
		assert.deepEqual(collection.thumbnail, { mediaId: media.mediaId, caption: "Test caption." });
		assert.equal(collection.recommended, false);

		assert.equal(
			await getStatus(
				updateCollectionRecommended(contributor, { id, body: { recommended: true } }),
			),
			403,
		);
		const { data } = await updateCollectionRecommended(moderator, {
			id,
			body: { recommended: true },
		});
		assert.deepEqual(data, { recommended: true });
		const { data: recommended } = await getCollection(anonymous, { id });
		assert.equal(recommended.recommended, true);

		const { data: hidden } = await updateCollection(contributor, {
			id,
			body: { title: collection.title, description: collection.description, visible: false },
		});
		assert.equal(hidden.recommended, false, "hiding resets the flag");
	});
});

describe("auth", () => {
	it("returns the current user", async () => {
		const contributor = await login(
			contributorCredentials.username,
			contributorCredentials.password,
		);
		const { data } = await getCurrentUser(contributor);
		assert.equal(data.username, contributorCredentials.username);
	});
});
