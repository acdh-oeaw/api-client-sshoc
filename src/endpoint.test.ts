import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { defineEndpoint, path } from "./endpoint.ts";

describe("path", () => {
	it("encodes interpolated values", () => {
		assert.equal(path`/api/items/${"a/b c"}/comments/${42}`, "/api/items/a%2Fb%20c/comments/42");
	});

	it("handles templates without interpolations", () => {
		assert.equal(path`/api/items`, "/api/items");
	});
});

describe("defineEndpoint", () => {
	it("sends the request descriptor with config and options", async () => {
		const requests: Array<Request> = [];
		const endpoint = defineEndpoint((params: { id: string }) => {
			return { method: "GET", path: path`/api/things/${params.id}`, responseType: "json" } as const;
		});

		assert.deepEqual(endpoint.request({ id: "x" }), {
			method: "GET",
			path: "/api/things/x",
			responseType: "json",
		});

		const response = await endpoint(
			{
				baseUrl: "https://api.test",
				async fetch(input, init) {
					requests.push(new Request(input, init));
					return Response.json({ ok: true });
				},
			},
			{ id: "x" },
			{ headers: { "x-test": "1" } },
		);
		assert.deepEqual(response, { data: { ok: true }, headers: {} });
		assert.equal(requests[0]?.url, "https://api.test/api/things/x");
		assert.equal(requests[0]?.headers.get("x-test"), "1");
	});
});
