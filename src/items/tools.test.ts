import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { HttpError } from "@acdh-oeaw/lib";

import { getAuthToken, signIn } from "../auth.ts";
import type { Config } from "../config.ts";
import { createTool, deleteTool, getTool, updateTool } from "./tools.ts";

const baseUrl = "https://api.test";

function createMockFetch(createResponse: (request: Request) => Response | Promise<Response>) {
	const requests: Array<Request> = [];
	async function fetch(input: Request | URL | string, init?: RequestInit): Promise<Response> {
		const request = new Request(input, init);
		requests.push(request.clone());
		return createResponse(request);
	}
	return { fetch, requests };
}

const tool = { category: "tool-or-service", label: "Tool", persistentId: "abc" };

describe("tools", () => {
	it("creates a tool with a json body", async () => {
		const mock = createMockFetch(() => Response.json(tool));
		const config: Config = { baseUrl, fetch: mock.fetch, headers: { authorization: "Bearer t" } };

		const response = await createTool(config, {
			body: { label: "Tool", description: "" },
			draft: true,
		});

		assert.deepEqual(response, { data: tool, headers: {} });
		assert.equal(mock.requests.length, 1);
		const [request] = mock.requests;
		assert.equal(request?.method, "POST");
		assert.equal(request?.url, `${baseUrl}/api/tools-services?draft=true`);
		assert.equal(request?.headers.get("authorization"), "Bearer t");
		assert.equal(request?.headers.get("content-type"), "application/json");
		assert.deepEqual(await request?.json(), { label: "Tool", description: "" });
	});

	it("does not retry creating a tool, even when configured globally", async () => {
		const mock = createMockFetch(() => {
			throw new TypeError("fetch failed");
		});
		const config: Config = { baseUrl, fetch: mock.fetch, retries: 3 };

		await assert.rejects(createTool(config, { body: { label: "Tool", description: "" } }));
		assert.equal(mock.requests.length, 1);
	});

	it("allows overriding descriptor retries per request", async () => {
		const mock = createMockFetch(() => {
			throw new TypeError("fetch failed");
		});
		const config: Config = { baseUrl, fetch: mock.fetch };

		await assert.rejects(
			createTool(config, { body: { label: "Tool", description: "" } }, { retries: 1 }),
		);
		assert.equal(mock.requests.length, 2);
	});

	it("updates a tool, encoding the persistent id", async () => {
		const mock = createMockFetch(() => Response.json(tool));
		const config: Config = { baseUrl, fetch: mock.fetch };

		await updateTool(config, { persistentId: "a/b", body: { label: "Tool", description: "" } });

		assert.equal(mock.requests[0]?.method, "PUT");
		assert.equal(mock.requests[0]?.url, `${baseUrl}/api/tools-services/a%2Fb`);
	});

	it("deletes a tool, resolving to undefined", async () => {
		const mock = createMockFetch(() => new Response(null, { status: 200 }));
		const config: Config = { baseUrl, fetch: mock.fetch };

		assert.deepEqual(await deleteTool(config, { persistentId: "abc", draft: true }), {
			data: undefined,
			headers: {},
		});
		assert.equal(mock.requests[0]?.method, "DELETE");
		assert.equal(mock.requests[0]?.url, `${baseUrl}/api/tools-services/abc?draft=true`);
	});

	it("throws HttpError on error responses", async () => {
		const mock = createMockFetch(() => new Response(null, { status: 403 }));
		const config: Config = { baseUrl, fetch: mock.fetch };

		await assert.rejects(getTool(config, { persistentId: "abc" }), (error) => {
			assert.ok(HttpError.is(error));
			assert.equal(error.response.status, 403);
			return true;
		});
	});

	it("only includes requested response headers", async () => {
		const mock = createMockFetch(() => Response.json(tool, { headers: { "x-other": "1" } }));
		const config: Config = { baseUrl, fetch: mock.fetch };

		assert.deepEqual((await getTool(config, { persistentId: "abc" })).headers, {});
	});

	it("creates serializable request descriptors", () => {
		const descriptor = updateTool.request({
			persistentId: "abc",
			body: { label: "Tool", description: "" },
		});

		assert.deepEqual(JSON.parse(JSON.stringify(descriptor)), descriptor);
	});
});

describe("auth", () => {
	it("returns the token from the response header", async () => {
		const mock = createMockFetch(
			() => new Response(null, { status: 200, headers: { authorization: "Bearer jwt" } }),
		);
		const config: Config = { baseUrl, fetch: mock.fetch };

		const response = await signIn(config, { body: { username: "u", password: "p" } });

		assert.deepEqual(response, { data: undefined, headers: { authorization: "Bearer jwt" } });
		assert.equal(getAuthToken(response), "Bearer jwt");
		assert.equal(mock.requests[0]?.method, "POST");
		assert.deepEqual(await mock.requests[0]?.json(), { username: "u", password: "p" });
	});

	it("throws when the token header is missing", () => {
		assert.throws(
			() => getAuthToken({ data: undefined, headers: { authorization: null } }),
			/Missing authorization header/,
		);
	});
});
