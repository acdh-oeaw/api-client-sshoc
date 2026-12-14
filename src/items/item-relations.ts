/**
 * Item relation types, e.g. "relates-to", and relations between items. Relations are usually set
 * via `relatedItems` in item bodies.
 */

import { defineEndpoint, jsonHeaders, path } from "../endpoint.ts";
import type { RequestDescriptor } from "../request.ts";
import type {
	ItemRelatedItem,
	ItemRelation,
	ItemRelationInput,
	Paginated,
	PaginationParams,
} from "./types.ts";

export interface ItemRelationList extends Paginated {
	itemRelations: Array<ItemRelation>;
}

/** Lists item relation types. */
export const getItemRelations = /* @__PURE__ */ defineEndpoint(
	(params: PaginationParams): RequestDescriptor<ItemRelationList> => {
		return {
			method: "GET",
			path: "/api/items-relations",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type ItemRelationParams = { code: string };

/** Returns an item relation type. */
export const getItemRelation = /* @__PURE__ */ defineEndpoint(
	(params: ItemRelationParams): RequestDescriptor<ItemRelation> => {
		return { method: "GET", path: path`/api/items-relations/${params.code}`, responseType: "json" };
	},
);

/** Creates an item relation type. Requires the "contributor" role. */
export const createItemRelation = /* @__PURE__ */ defineEndpoint(
	(params: { body: ItemRelationInput }): RequestDescriptor<ItemRelation> => {
		return {
			method: "POST",
			path: "/api/items-relations",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates an item relation type. */
export const updateItemRelation = /* @__PURE__ */ defineEndpoint(
	(params: ItemRelationParams & { body: ItemRelationInput }): RequestDescriptor<ItemRelation> => {
		return {
			method: "PUT",
			path: path`/api/items-relations/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes an item relation type. Requires the "contributor" role. */
export const deleteItemRelation = /* @__PURE__ */ defineEndpoint(
	(
		params: ItemRelationParams & {
			/**
			 * Also delete relations between items using this type.
			 *
			 * @default false
			 */
			force?: boolean;
		},
	): RequestDescriptor<undefined> => {
		const { code, ...searchParams } = params;
		return {
			method: "DELETE",
			path: path`/api/items-relations/${code}`,
			searchParams,
			responseType: "void",
		};
	},
);

export type ItemRelatedItemParams = {
	/**
	 * Relate the current user's draft (subject) to an item, without creating new versions. Do not
	 * relate two drafts: the API then fails to read the subject draft (500).
	 *
	 * @default false
	 */
	draft?: boolean;
	/** Persistent ID of the related item. */
	objectId: string;
	/** Persistent ID of the item. */
	subjectId: string;
};

/**
 * Relates two items, and creates new versions of both. Requires the "contributor" role.
 * Contributors' versions get status "suggested".
 */
export const createItemRelatedItem = /* @__PURE__ */ defineEndpoint(
	(
		params: ItemRelatedItemParams & { body: { code: string } },
	): RequestDescriptor<ItemRelatedItem> => {
		const { body, objectId, subjectId, ...searchParams } = params;
		return {
			method: "POST",
			path: path`/api/items-relations/${subjectId}/${objectId}`,
			searchParams,
			body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Removes the relation between two items. Requires the "contributor" role. */
export const deleteItemRelatedItem = /* @__PURE__ */ defineEndpoint(
	(params: ItemRelatedItemParams): RequestDescriptor<undefined> => {
		const { objectId, subjectId, ...searchParams } = params;
		return {
			method: "DELETE",
			path: path`/api/items-relations/${subjectId}/${objectId}`,
			searchParams,
			responseType: "void",
		};
	},
);
