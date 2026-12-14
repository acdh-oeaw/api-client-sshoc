import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { uploadMediaChunk } from "./media.ts";

const baseUrl = "https://api.test";

function createConfig(requests: Array<Request>) {
	return {
		baseUrl,
		async fetch(input: Request | URL | string, init?: RequestInit) {
			requests.push(new Request(input, init));
			return Response.json({ mediaId: "id", nextChunkNo: 1 });
		},
	};
}

describe("media", () => {
	it("sends the file name with the first chunk", async () => {
		const requests: Array<Request> = [];

		await uploadMediaChunk(createConfig(requests), {
			chunk: new Blob(["chunk"], { type: "image/png" }),
			filename: "image.png",
			no: 0,
		});

		const request = requests[0]!;
		assert.equal(request.url, `${baseUrl}/api/media/upload/chunk?no=0`);
		const chunk = (await request.formData()).get("chunk");
		assert.ok(chunk instanceof File);
		assert.equal(chunk.name, "image.png");
		assert.equal(chunk.type, "image/png");
		assert.equal(await chunk.text(), "chunk");
	});

	it("sends later chunks with the media id", async () => {
		const requests: Array<Request> = [];

		await uploadMediaChunk(createConfig(requests), {
			chunk: new Blob(["chunk"]),
			mediaId: "id",
			no: 1,
		});

		assert.equal(requests[0]!.url, `${baseUrl}/api/media/upload/chunk?mediaId=id&no=1`);
	});
});
