/**
 * Collections of items, curated by users. Visible collections are listed; owners and moderators
 * can update and delete them. Other users can suggest items for visible collections, which owners
 * approve or reject.
 */

import type { Actor, ActorRole } from "../actors/types.ts";
import { defineEndpoint, jsonHeaders, path } from "../endpoint.ts";
import type {
	IsoDateTimeString,
	ItemCategoryWithStep,
	ItemMediaInput,
	Paginated,
	PaginationParams,
} from "../items/types.ts";
import type { RequestDescriptor } from "../request.ts";
import type { User } from "../users/types.ts";
import type { Concept } from "../vocabularies/types.ts";

/** Public fields of a user, e.g. the owner of a collection. */
export type CollectionUser = Pick<User, "config" | "displayName" | "id" | "username">;

export interface CollectionItem {
	category: ItemCategoryWithStep;
	/** Comment of the suggestion. */
	comment?: string;
	/** Of the current item version. */
	description: string;
	/** ID of the collection item, e.g. to approve a suggestion. */
	id: number;
	persistentId: string;
	/** Not yet approved by the owner. Only returned with `suggested: true`, see `getCollection`. */
	suggested: boolean;
	/** When the item was suggested. Only for pending suggestions made since the backend records it. */
	suggestedAt?: IsoDateTimeString;
	/** Who suggested the item. Only for pending suggestions made since the backend records it. */
	suggestedBy?: CollectionUser;
	/** Of the current item version. */
	title: string;
	/** Label of the item category, e.g. "Tools & Services". Prefer `category`. */
	type: string;
}

export interface CollectionContributor {
	actor: Actor;
	role: ActorRole;
}

/**
 * Unlike item media, only references the media file, see `getMediaInfo` for its details. Verified
 * against the API, the OpenAPI spec also lists `filename`, `location` and `mimeType`.
 */
export interface CollectionThumbnail {
	caption?: string;
	concept?: Concept;
	mediaId: string;
}

/** Collection in lists, and returned by `updateCollection`, without items. */
export interface CollectionSummary {
	contributors: Array<CollectionContributor>;
	createdAt: IsoDateTimeString;
	description: string;
	id: number;
	owner: CollectionUser;
	/** Set by moderators, only for visible collections. */
	recommended: boolean;
	/** Number of pending suggestions. */
	suggestionsCount: number;
	thumbnail?: CollectionThumbnail;
	title: string;
	updatedAt: IsoDateTimeString;
	visible: boolean;
}

/** Collection returned by `getCollection`, with a page of its items. */
export interface Collection extends CollectionSummary {
	collectionItems: Paginated & { items: Array<CollectionItem> };
}

/**
 * Stricter than the OpenAPI spec, verified against the API: `title` and `description` are required,
 * and must not be blank (400 otherwise). Line breaks are removed from `title`, and HTML in
 * `description` is converted to Markdown.
 */
export interface CollectionInput {
	/** Persistent IDs of the initial items. Only used by `createCollection`. */
	containedItems?: Array<string>;
	contributors?: Array<{ actor: { id: number }; role: { code: string } }>;
	description: string;
	thumbnail?: ItemMediaInput;
	title: string;
	/**
	 * Lists and search results only include visible collections. Other collections can only be read
	 * by their owner and moderators, `getCollection` responds with 404 otherwise. Hiding a
	 * collection also resets `recommended`.
	 *
	 * @default false
	 */
	visible?: boolean;
}

/** The backend ignores `containedItems` on update. */
export type CollectionUpdateInput = Omit<CollectionInput, "containedItems">;

export interface CollectionList extends Paginated {
	collections: Array<CollectionSummary>;
}

export type GetCollectionsParams = PaginationParams & {
	/**
	 * "PUBLIC": visible collections; "PRIVATE": the current user's collections which are not
	 * visible; "OWNED_BY_CALLER": all of the current user's collections.
	 *
	 * @default "PUBLIC"
	 */
	readMode?: "OWNED_BY_CALLER" | "PRIVATE" | "PUBLIC";
};

/** Lists collections. */
export const getCollections = /* @__PURE__ */ defineEndpoint(
	(params: GetCollectionsParams): RequestDescriptor<CollectionList> => {
		return {
			method: "GET",
			path: "/api/collections",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type CollectionParams = { id: number };

export type GetCollectionParams = CollectionParams &
	PaginationParams & {
		/**
		 * `false`: approved items; `true`: pending suggestions, only for the owner and moderators (403
		 * otherwise). `collectionItems.hits` counts only the requested kind.
		 *
		 * @default false
		 */
		suggested?: boolean;
	};

/**
 * Returns a collection, with a page of its items (`page` and `perpage`). Responds with 404 for
 * collections which are not visible, except for the owner and moderators.
 */
export const getCollection = /* @__PURE__ */ defineEndpoint(
	(params: GetCollectionParams): RequestDescriptor<Collection> => {
		const { id, ...searchParams } = params;
		return {
			method: "GET",
			path: path`/api/collections/${id}`,
			searchParams,
			responseType: "json",
		};
	},
);

/** Creates a collection, owned by the current user. Requires authentication. */
export const createCollection = /* @__PURE__ */ defineEndpoint(
	(params: { body: CollectionInput }): RequestDescriptor<Collection> => {
		return {
			method: "POST",
			path: "/api/collections",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/**
 * Replaces the metadata of a collection: omitted fields are cleared. Items and pending suggestions
 * are kept, use `addCollectionItem` and `removeCollectionItem` to change items. Requires being the
 * owner, or the "moderator" role.
 */
export const updateCollection = /* @__PURE__ */ defineEndpoint(
	(
		params: CollectionParams & { body: CollectionUpdateInput },
	): RequestDescriptor<CollectionSummary> => {
		return {
			method: "PUT",
			path: path`/api/collections/${params.id}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes a collection. Requires being the owner, or the "moderator" role. */
export const deleteCollection = /* @__PURE__ */ defineEndpoint(
	(params: CollectionParams): RequestDescriptor<undefined> => {
		return { method: "DELETE", path: path`/api/collections/${params.id}`, responseType: "void" };
	},
);

/**
 * Adds an item to a collection, as an approved item. Fails (400) when the item does not exist, or is
 * already in the collection, approved or pending. Requires being the owner, or the "moderator" role.
 */
export const addCollectionItem = /* @__PURE__ */ defineEndpoint(
	(
		params: CollectionParams & { body: { persistentId: string } },
	): RequestDescriptor<Collection> => {
		return {
			method: "POST",
			path: path`/api/collections/${params.id}/items`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/**
 * Removes an approved item from a collection. Responds with 404 when the item is not an approved
 * item of the collection, reject pending suggestions with `reviewCollectionSuggestion` instead.
 * Requires being the owner, or the "moderator" role.
 */
export const removeCollectionItem = /* @__PURE__ */ defineEndpoint(
	(params: CollectionParams & { persistentId: string }): RequestDescriptor<Collection> => {
		return {
			method: "DELETE",
			path: path`/api/collections/${params.id}/items/${params.persistentId}`,
			responseType: "json",
		};
	},
);

/**
 * Suggests an item for a visible collection, and notifies the owner via inbox message. Fails (400)
 * when the item is already in the collection, approved or pending. Requires authentication.
 */
export const suggestCollectionItem = /* @__PURE__ */ defineEndpoint(
	(
		params: CollectionParams & { body: { comment?: string; itemPersistentId: string } },
	): RequestDescriptor<undefined> => {
		return {
			method: "POST",
			path: path`/api/collections/${params.id}/suggestions`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "void",
			retries: 0,
		};
	},
);

/**
 * Approves or rejects a suggested item. Requires being the owner, or the "moderator" role (403
 * otherwise). Responds with 404 when the suggestion does not exist or belongs to another
 * collection, and fails (400) when it refers to an approved item.
 */
export const reviewCollectionSuggestion = /* @__PURE__ */ defineEndpoint(
	(
		params: CollectionParams & {
			body: { action: "APPROVE" | "REJECT" };
			/** ID of the collection item, see `CollectionItem["id"]`. */
			suggestionId: number;
		},
	): RequestDescriptor<undefined> => {
		return {
			method: "POST",
			path: path`/api/collections/${params.id}/suggestions/${params.suggestionId}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "void",
			retries: 0,
		};
	},
);

/**
 * Sets whether a collection is recommended. Requires the "moderator" role. Fails (400) when
 * recommending a collection which is not visible. The flag is ignored in `createCollection` and
 * `updateCollection`, but hiding a collection resets it.
 */
export const updateCollectionRecommended = /* @__PURE__ */ defineEndpoint(
	(
		params: CollectionParams & { body: { recommended: boolean } },
	): RequestDescriptor<{ recommended: boolean }> => {
		return {
			method: "PUT",
			path: path`/api/collections/${params.id}/recommended`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

export type SearchCollectionsParams = PaginationParams & {
	/**
	 * Interpret `q` as search engine query syntax.
	 *
	 * @default false
	 */
	advanced?: boolean;
	q?: string;
	/** Only recommended collections. */
	recommended?: boolean;
};

export interface SearchCollection {
	createdAt: IsoDateTimeString;
	description: string;
	id: number;
	/** Number of approved items. */
	itemsCount: number;
	owner: CollectionUser;
	recommended: boolean;
	title: string;
	updatedAt: IsoDateTimeString;
	/** Always `true`, search only returns visible collections. */
	visible: boolean;
}

export interface SearchCollectionsResponse extends Paginated {
	collections: Array<SearchCollection>;
	q?: string;
}

/** Searches visible collections. */
export const searchCollections = /* @__PURE__ */ defineEndpoint(
	(params: SearchCollectionsParams): RequestDescriptor<SearchCollectionsResponse> => {
		return {
			method: "GET",
			path: "/api/collection-search",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);
