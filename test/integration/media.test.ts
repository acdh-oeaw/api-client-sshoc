/**
 * Media endpoints. Uploaded media which are not referenced by items are deleted by the API after
 * a while; the test media source is deleted afterwards, which requires a moderator account.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	completeMediaUpload,
	createMediaSource,
	deleteMediaSource,
	getMediaFile,
	getMediaInfo,
	getMediaSource,
	getMediaSources,
	getMediaThumbnail,
	getTools,
	updateMediaSource,
	uploadMedia,
	uploadMediaChunk,
	type Config,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	getStatus,
	login,
	moderatorCredentials,
} from "./helpers.ts";

/** 1x1 transparent png. */
const png = Uint8Array.from(
	atob(
		"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
	),
	(char) => char.charCodeAt(0),
);

describe("media, public", () => {
	it("returns media sources", async () => {
		const { data } = await getMediaSources(anonymous);
		assert.ok(data.length > 0);
		const { data: source } = await getMediaSource(anonymous, { code: data[0]!.code });
		assert.deepEqual(source, data[0]);
	});

	it("returns media info of items", async () => {
		const { data: tools } = await getTools(anonymous, { perpage: 50 });
		const media = tools.tools.flatMap((tool) => tool.media)[0];
		assert.ok(media, "a tool with media");
		const { mediaId } = media.info;

		const { data: info } = await getMediaInfo(anonymous, { mediaId });
		assert.equal(info.mediaId, mediaId);
	});
});

describe("media as contributor", () => {
	let contributor: Config;

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
	});

	it("uploads and downloads media", async () => {
		const { data: uploaded } = await uploadMedia(contributor, {
			file: new Blob([png], { type: "image/png" }),
			filename: "api-client-sshoc-test.png",
		});
		assert.equal(uploaded.category, "image");
		assert.equal(uploaded.filename, "api-client-sshoc-test.png");
		assert.equal(uploaded.mimeType, "image/png");

		const { data: file } = await getMediaFile(anonymous, { mediaId: uploaded.mediaId });
		assert.equal(file.type, "image/png");
		assert.deepEqual(new Uint8Array(await file.arrayBuffer()), png);

		if (uploaded.hasThumbnail) {
			const { data: thumbnail } = await getMediaThumbnail(anonymous, { mediaId: uploaded.mediaId });
			assert.ok(thumbnail.size > 0);
		} else {
			assert.equal(
				await getStatus(getMediaThumbnail(anonymous, { mediaId: uploaded.mediaId })),
				404,
			);
		}
	});

	it("uploads media in chunks", async () => {
		const split = 20;
		const { data: first } = await uploadMediaChunk(contributor, {
			no: 0,
			chunk: new Blob([png.slice(0, split)], { type: "image/png" }),
			filename: "api-client-sshoc-test.png",
		});
		assert.equal(first.nextChunkNo, 1);
		assert.equal(first.filename, "api-client-sshoc-test.png");
		assert.equal(first.mimeType, "image/png");
		const { data: second } = await uploadMediaChunk(contributor, {
			mediaId: first.mediaId,
			no: 1,
			chunk: new Blob([png.slice(split)], { type: "image/png" }),
		});
		assert.equal(second.nextChunkNo, 2);

		/** Without `filename`, the API keeps the file name of the first chunk. */
		const { data: completed } = await completeMediaUpload(contributor, { mediaId: first.mediaId });
		assert.equal(completed.mediaId, first.mediaId);
		assert.equal(completed.filename, "api-client-sshoc-test.png");

		const { data: file } = await getMediaFile(anonymous, { mediaId: first.mediaId });
		assert.deepEqual(new Uint8Array(await file.arrayBuffer()), png);
	});
});

describe("media sources as moderator", { skip: moderatorCredentials == null }, () => {
	let moderator: Config;
	const code = `api-client-sshoc-test-${String(Date.now())}`;
	let created = false;

	before(async () => {
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		if (created) await getStatus(deleteMediaSource(moderator, { code }));
	});

	it("creates, updates and deletes a media source", async () => {
		const { data: source } = await createMediaSource(moderator, {
			body: { code, mediaCategory: "video", serviceUrl: `https://example.org/${code}/` },
		});
		created = true;
		assert.equal(source.code, code);

		const { data: updated } = await updateMediaSource(moderator, {
			code,
			body: { code, mediaCategory: "image", serviceUrl: `https://example.org/${code}/` },
		});
		assert.equal(updated.mediaCategory, "image");

		await deleteMediaSource(moderator, { code });
		created = false;
		assert.equal(await getStatus(getMediaSource(anonymous, { code })), 404);
	});
});
