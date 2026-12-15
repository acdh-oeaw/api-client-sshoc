import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
	exchangeOAuthRegistrationToken,
	exchangeOAuthToken,
	getAuthToken,
	getEoscAuthorizationUrl,
} from "./auth.ts";
import { getOaiPmh } from "./oai-pmh.ts";
import { resolveUrl } from "./request.ts";

const baseUrl = "https://api.test";

describe("OAuth", () => {
	it("creates the EOSC authorization URL", () => {
		const url = getEoscAuthorizationUrl(
			{ baseUrl },
			{
				successRedirectUrl: "https://app.test/success",
				failureRedirectUrl: "https://app.test/failure",
				registrationRedirectUrl: "https://app.test/register",
			},
		);
		assert.equal(url.pathname, "/oauth2/authorize/eosc");
		assert.equal(url.searchParams.get("success-redirect-url"), "https://app.test/success");
		assert.equal(url.searchParams.get("failure-redirect-url"), "https://app.test/failure");
		assert.equal(url.searchParams.get("registration-redirect-url"), "https://app.test/register");
	});

	it("exchanges tokens, reading the auth token from the response header", async () => {
		const bodies: Array<unknown> = [];
		const config = {
			baseUrl,
			async fetch(input: Request | URL | string, init?: RequestInit) {
				const request = new Request(input, init);
				const body = (await request.json()) as { registration: boolean };
				bodies.push(body);
				const headers = { authorization: "Bearer jwt" };
				return body.registration
					? Response.json({ id: 1, displayName: "User", email: "user@example.org" }, { headers })
					: new Response(null, { headers });
			},
		};

		const response = await exchangeOAuthToken(config, { body: { token: "t" } });
		assert.equal(getAuthToken(response), "Bearer jwt");
		assert.equal(response.data, undefined);

		const registration = await exchangeOAuthRegistrationToken(config, { body: { token: "t" } });
		assert.equal(getAuthToken(registration), "Bearer jwt");
		assert.deepEqual(registration.data, { id: 1, displayName: "User", email: "user@example.org" });

		assert.deepEqual(bodies, [
			{ token: "t", registration: false },
			{ token: "t", registration: true },
		]);
	});
});

describe("oai-pmh", () => {
	it("sends the verb and its params, accepting XML", () => {
		const request = getOaiPmh.request({ verb: "ListRecords", metadataPrefix: "oai_dc" });
		assert.equal(
			resolveUrl({ baseUrl }, request).toString(),
			`${baseUrl}/api/oai-pmh/oai-pmh-repository.xml?verb=ListRecords&metadataPrefix=oai_dc`,
		);
		assert.equal(request.headers?.accept, "application/xml");
		assert.equal(request.responseType, "text");
	});
});
