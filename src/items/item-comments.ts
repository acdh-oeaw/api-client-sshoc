/** Comments on items, by persistent ID, across versions. */

import { defineEndpoint, jsonHeaders, path } from "../endpoint.ts";
import type { RequestDescriptor } from "../request.ts";
import type { ItemComment, ItemCommentInput } from "./types.ts";

export type ItemCommentsParams = {
	/** Persistent ID of the item. */
	persistentId: string;
};

export type ItemCommentParams = ItemCommentsParams & { id: number };

/** Lists the comments on an item. Requires authentication. */
export const getItemComments = /* @__PURE__ */ defineEndpoint(
	(params: ItemCommentsParams): RequestDescriptor<Array<ItemComment>> => {
		return {
			method: "GET",
			path: path`/api/items/${params.persistentId}/comments`,
			responseType: "json",
		};
	},
);

/** Lists the latest comments on an item. */
export const getLatestItemComments = /* @__PURE__ */ defineEndpoint(
	(params: ItemCommentsParams): RequestDescriptor<Array<ItemComment>> => {
		return {
			method: "GET",
			path: path`/api/items/${params.persistentId}/last-comments`,
			responseType: "json",
		};
	},
);

/**
 * Comments on an item. Requires authentication. Only active items which are not drafts can be
 * commented on, 400 otherwise.
 */
export const createItemComment = /* @__PURE__ */ defineEndpoint(
	(params: ItemCommentsParams & { body: ItemCommentInput }): RequestDescriptor<ItemComment> => {
		return {
			method: "POST",
			path: path`/api/items/${params.persistentId}/comments`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates a comment. Requires the "moderator" role, or to be the comment's creator. */
export const updateItemComment = /* @__PURE__ */ defineEndpoint(
	(params: ItemCommentParams & { body: ItemCommentInput }): RequestDescriptor<ItemComment> => {
		return {
			method: "PUT",
			path: path`/api/items/${params.persistentId}/comments/${params.id}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes a comment. Requires the "moderator" role, or to be the comment's creator. */
export const deleteItemComment = /* @__PURE__ */ defineEndpoint(
	(params: ItemCommentParams): RequestDescriptor<undefined> => {
		return {
			method: "DELETE",
			path: path`/api/items/${params.persistentId}/comments/${params.id}`,
			responseType: "void",
		};
	},
);
