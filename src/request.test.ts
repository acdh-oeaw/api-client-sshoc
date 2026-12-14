import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { searchItems } from "./items/search.ts";
import { resolveUrl } from "./request.ts";

const baseUrl = "https://api.test";

describe("resolveUrl", () => {
	it("drops empty search params, also in arrays", () => {
		const url = resolveUrl(
			{ baseUrl },
			searchItems.request({
				q: "",
				categories: ["dataset", "tool-or-service"],
				"f.keyword": ["", "corpus"],
				"d.status": "(suggested OR ingested)",
				"d.keyword": "",
			}),
		);
		assert.equal(
			url.href,
			`${baseUrl}/api/item-search?categories=dataset&categories=tool-or-service&f.keyword=corpus&d.status=%28suggested+OR+ingested%29`,
		);
	});
});
