import * as assert from "node:assert/strict";
import { before, describe, it } from "node:test";

import { getAuthToken, getCurrentUser, signIn, type Config } from "../../src/index.ts";
import { anonymous, contributorCredentials, getRejection, getStatus, login } from "./helpers.ts";

describe("auth", () => {
	let contributor: Config;

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
	});

	it("returns a bearer token on sign-in", async () => {
		const response = await signIn(anonymous, { body: contributorCredentials });

		assert.equal(response.data, undefined);
		assert.match(getAuthToken(response), /^Bearer \S+$/);
	});

	it("rejects invalid credentials", async () => {
		const status = await getStatus(
			signIn(anonymous, { body: { ...contributorCredentials, password: "invalid" } }),
		);

		assert.ok(status === 401 || status === 403, `Unexpected status ${String(status)}.`);
	});

	it("returns the current user", async () => {
		const { data } = await getCurrentUser(contributor);

		assert.equal(data.username, contributorCredentials.username);
		assert.equal(data.role, "contributor");
		assert.equal(data.status, "enabled");
		assert.equal(typeof data.email, "string");
	});

	it("rejects unauthenticated requests", async () => {
		const details = await getRejection(getCurrentUser(anonymous));

		assert.equal(details.status, 403);
		assert.equal(details.message, "Forbidden");
	});

	it("requires the bearer prefix", async () => {
		const headers = contributor.headers as Record<string, string>;
		const token = headers["authorization"]!.replace(/^Bearer /, "");

		assert.equal(
			await getStatus(getCurrentUser({ ...anonymous, headers: { authorization: token } })),
			403,
		);
	});
});
