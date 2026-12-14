/**
 * Item sources, i.e. external services where items have IDs, e.g. "GitHub", referenced in
 * `externalIds` of items.
 */

import { defineEndpoint, jsonHeaders, path, type NoParams } from "../endpoint.ts";
import type { RequestDescriptor } from "../request.ts";
import type { ItemSource, ItemSourceInput } from "./types.ts";

export type ItemSourceParams = { code: string };

/** Lists all item sources. */
export const getItemSources = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<Array<ItemSource>> => {
		return { method: "GET", path: "/api/item-sources", responseType: "json" };
	},
);

/** Returns an item source. */
export const getItemSource = /* @__PURE__ */ defineEndpoint(
	(params: ItemSourceParams): RequestDescriptor<ItemSource> => {
		return { method: "GET", path: path`/api/item-sources/${params.code}`, responseType: "json" };
	},
);

/** Creates an item source. Requires the "moderator" role. */
export const createItemSource = /* @__PURE__ */ defineEndpoint(
	(params: { body: ItemSourceInput }): RequestDescriptor<ItemSource> => {
		return {
			method: "POST",
			path: "/api/item-sources",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates an item source, `body.code` renames it. Requires the "moderator" role. */
export const updateItemSource = /* @__PURE__ */ defineEndpoint(
	(params: ItemSourceParams & { body: ItemSourceInput }): RequestDescriptor<ItemSource> => {
		return {
			method: "PUT",
			path: path`/api/item-sources/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes an item source. Requires the "moderator" role. */
export const deleteItemSource = /* @__PURE__ */ defineEndpoint(
	(params: ItemSourceParams): RequestDescriptor<undefined> => {
		return {
			method: "DELETE",
			path: path`/api/item-sources/${params.code}`,
			responseType: "void",
		};
	},
);
