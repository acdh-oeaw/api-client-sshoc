/** Items of any category. */

import { defineEndpoint, path, type NoParams } from "../endpoint.ts";
import type { RequestDescriptor } from "../request.ts";
import type {
	ItemBasic,
	ItemBasicExtended,
	ItemCategoryWithStep,
	Paginated,
	PaginationParams,
} from "./types.ts";

export type ItemListOrder = "label" | "modified-on";

export type GetItemListParams = PaginationParams & {
	order?: ItemListOrder;
};

export interface ItemList<TItem = ItemBasic> extends Paginated {
	items: Array<TItem>;
}

/** Returns the labels of all item categories, including "step". */
export const getItemCategories = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<Record<ItemCategoryWithStep, string>> => {
		return { method: "GET", path: "/api/items-categories", responseType: "json" };
	},
);

/**
 * Lists the items the current user contributed to, of any status. Responds with `null` without
 * authentication.
 */
export const getContributedItems = /* @__PURE__ */ defineEndpoint(
	(params: GetItemListParams): RequestDescriptor<ItemList<ItemBasicExtended> | null> => {
		return {
			method: "GET",
			path: "/api/contributed-items",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

/** Lists the current user's drafts. Requires authentication. */
export const getDraftItems = /* @__PURE__ */ defineEndpoint(
	(params: GetItemListParams): RequestDescriptor<ItemList> => {
		return {
			method: "GET",
			path: "/api/draft-items",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

/**
 * Lists deleted items. Responds with `null` for users without the "moderator" role, and is slow
 * on large instances.
 */
export const getDeletedItems = /* @__PURE__ */ defineEndpoint(
	(params: GetItemListParams): RequestDescriptor<ItemList | null> => {
		return {
			method: "GET",
			path: "/api/deleted-items",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type GetSourceItemsParams = PaginationParams & {
	/** ID of the source (not the item source), see `getSources`. */
	sourceId: number;
};

/** Lists the items harvested from a source. */
export const getSourceItems = /* @__PURE__ */ defineEndpoint(
	(params: GetSourceItemsParams): RequestDescriptor<ItemList> => {
		const { sourceId, ...searchParams } = params;
		return {
			method: "GET",
			path: path`/api/sources/${sourceId}/items`,
			searchParams,
			responseType: "json",
		};
	},
);

export type GetSourceItemsBySourceItemIdParams = GetSourceItemsParams & {
	/** ID of the item at the source. */
	sourceItemId: string;
};

/** Lists the items harvested from a source with the given ID at the source. */
export const getSourceItemsBySourceItemId = /* @__PURE__ */ defineEndpoint(
	(params: GetSourceItemsBySourceItemIdParams): RequestDescriptor<ItemList> => {
		const { sourceId, sourceItemId, ...searchParams } = params;
		return {
			method: "GET",
			path: path`/api/sources/${sourceId}/items/${sourceItemId}`,
			searchParams,
			responseType: "json",
		};
	},
);
