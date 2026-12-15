import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { send } from "../request.ts";
import type { PropertyTypeInput, PropertyTypeUpdateInput } from "./types.ts";
import {
	createPropertyType,
	createVocabulary,
	exportVocabulary,
	updatePropertyType,
} from "./vocabularies.ts";

const baseUrl = "https://api.test";

describe("vocabularies", () => {
	it("uploads vocabulary files as multipart form data, named after the vocabulary code", async () => {
		const requests: Array<Request> = [];
		const config = {
			baseUrl,
			async fetch(input: Request | URL | string, init?: RequestInit) {
				requests.push(new Request(input, init));
				return Response.json({ code: "test", closed: true });
			},
		};

		await createVocabulary(config, { code: "test", closed: true, file: new Blob(["ttl"]) });

		const request = requests[0]!;
		assert.equal(request.url, `${baseUrl}/api/vocabularies?closed=true`);
		assert.match(request.headers.get("content-type") ?? "", /^multipart\/form-data; boundary=/);
		const file = (await request.formData()).get("ttl");
		assert.ok(file instanceof File);
		assert.equal(file.name, "test.ttl");
		assert.equal(await file.text(), "ttl");
	});

	it("resolves text responses to strings", async () => {
		const config = {
			baseUrl,
			async fetch(input: Request | URL | string, init?: RequestInit) {
				assert.equal(new Request(input, init).headers.get("accept"), "text/turtle");
				return new Response("@prefix skos: <http://www.w3.org/2004/02/skos/core#> .");
			},
		};

		const { data } = await exportVocabulary(config, { code: "test" });
		assert.equal(data, "@prefix skos: <http://www.w3.org/2004/02/skos/core#> .");
	});

	it("resolves blob responses to blobs", async () => {
		const config = {
			baseUrl,
			async fetch() {
				return new Response(new Blob(["bytes"], { type: "image/png" }));
			},
		};

		const { data } = await send<Blob>(config, {
			method: "GET",
			path: "/file",
			responseType: "blob",
		});
		assert.ok(data instanceof Blob);
		assert.equal(await data.text(), "bytes");
	});

	it("only allows vocabularies for concept property types", async () => {
		const bodies: Array<unknown> = [];
		const config = {
			baseUrl,
			async fetch(input: Request | URL | string, init?: RequestInit) {
				bodies.push(await new Request(input, init).json());
				return Response.json({});
			},
		};

		const concept: PropertyTypeInput = {
			code: "keyword",
			label: "Keyword",
			type: "concept",
			allowedVocabularies: ["sshoc-keyword"],
		};
		// @ts-expect-error The API rejects vocabularies for other types than "concept".
		const value: PropertyTypeInput = {
			code: "terms-of-use",
			label: "Terms of use",
			type: "string",
			allowedVocabularies: [],
		};
		await createPropertyType(config, { body: concept });
		await createPropertyType(config, { body: value });

		assert.deepEqual(bodies, [concept, value]);
	});

	it("only allows updating vocabularies with type concept", () => {
		const concept: PropertyTypeUpdateInput = {
			label: "Keyword",
			type: "concept",
			allowedVocabularies: ["sshoc-keyword"],
		};
		// @ts-expect-error The API does not reject vocabularies for other types than "concept".
		const value: PropertyTypeUpdateInput = {
			label: "Terms of use",
			type: "string",
			allowedVocabularies: ["sshoc-keyword"],
		};
		// @ts-expect-error Without type, the API cannot check that it is "concept".
		const unknown: PropertyTypeUpdateInput = {
			label: "Keyword",
			allowedVocabularies: ["sshoc-keyword"],
		};

		for (const body of [concept, value, unknown]) {
			assert.equal(updatePropertyType.request({ code: "keyword", body }).body, body);
		}
	});
});
