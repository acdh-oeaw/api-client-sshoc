import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { HttpError, TimeoutError } from "@acdh-oeaw/lib";

import { getErrorDetails } from "./errors.ts";

function createHttpError(response: Response): HttpError {
	return new HttpError(new Request("https://api.test/api/tools-services"), response);
}

describe("getErrorDetails", () => {
	it("returns null for other errors", async () => {
		assert.equal(await getErrorDetails(new Error("x")), null);
		assert.equal(await getErrorDetails(new TimeoutError(new Request("https://api.test"))), null);
	});

	it("reads validation errors", async () => {
		const body = {
			timestamp: "2026-12-12 11:41:04",
			status: 400,
			errors: [
				{ field: "description", code: "field.required", message: "Description is required." },
			],
		};
		const details = await getErrorDetails(createHttpError(Response.json(body, { status: 400 })));

		assert.deepEqual(details, {
			body,
			fieldErrors: [
				{ code: "field.required", field: "description", message: "Description is required." },
			],
			message: null,
			status: 400,
		});
	});

	it("reads error messages", async () => {
		const body = {
			timestamp: "2026-12-12 09:48:40",
			status: 400,
			error: "Page size must not be greater than 100!",
		};
		const details = await getErrorDetails(createHttpError(Response.json(body, { status: 400 })));

		assert.equal(details?.message, "Page size must not be greater than 100!");
		assert.deepEqual(details?.fieldErrors, []);
	});

	it("reads Spring default errors", async () => {
		const body = {
			timestamp: "2026-12-12T11:40:57.011+00:00",
			status: 403,
			error: "Forbidden",
			path: "/api/auth/me",
		};
		const details = await getErrorDetails(createHttpError(Response.json(body, { status: 403 })));

		assert.equal(details?.message, "Forbidden");
		assert.equal(details?.status, 403);
	});

	it("handles empty bodies", async () => {
		const details = await getErrorDetails(createHttpError(new Response(null, { status: 404 })));

		assert.deepEqual(details, { body: null, fieldErrors: [], message: null, status: 404 });
	});

	it("handles text bodies", async () => {
		const details = await getErrorDetails(
			createHttpError(new Response("Collection not found", { status: 400 })),
		);

		assert.equal(details?.message, "Collection not found");
		assert.equal(details?.body, "Collection not found");
	});

	it("leaves the response body readable", async () => {
		const error = createHttpError(Response.json({ error: "x" }, { status: 400 }));
		await getErrorDetails(error);

		assert.deepEqual(await error.response.json(), { error: "x" });
	});
});
