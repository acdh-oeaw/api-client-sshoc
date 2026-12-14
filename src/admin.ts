/** Search index maintenance. Actor and concept reindexing are `reindexActors` and `reindexConcepts`. */

import { defineEndpoint, type NoParams } from "./endpoint.ts";
import type { RequestDescriptor } from "./request.ts";

/** Rebuilds the item search index. Requires the "administrator" role. */
export const reindexItems = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<undefined> => {
		return { method: "PUT", path: "/api/item-reindex", responseType: "void", timeout: false };
	},
);

/** Rebuilds the item search autocomplete index. Requires the "administrator" role. */
export const rebuildAutocompleteIndex = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<undefined> => {
		return {
			method: "PUT",
			path: "/api/item-autocomplete-rebuild",
			responseType: "void",
			timeout: false,
		};
	},
);
