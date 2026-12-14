/**
 * Endpoint builders shared by all item categories (datasets, publications, tools, training
 * materials, workflows) and workflow steps. Not public: each category module exports its
 * endpoints, e.g. `getDataset`.
 *
 * Permissions and review flow (not in the OpenAPI spec, verified against the API):
 *
 * - reading approved items is public
 * - creating and updating requires the "contributor" role, items created or updated by
 *   contributors get status "suggested", and are only visible to them and moderators, with
 *   `approved: false`
 * - contributors create drafts (`draft: true`), and submit them with `commit*Draft`; moderators
 *   accept suggested items with `update*`, and reject them with `delete*`
 * - deleting requires the "moderator" role, except for deleting one's own drafts, see `delete*`
 */

import { defineEndpoint, jsonHeaders, type Endpoint, type NoParams } from "../endpoint.ts";
import type { SearchParams } from "../request.ts";
import type { User } from "../users/types.ts";
import type {
	ItemCategoryWithStep,
	ItemDifferences,
	ItemHistoryEntry,
	Paginated,
	PaginationParams,
	Source,
} from "./types.ts";

/** Type-only keys, carrying the item and input types of a resource. */
declare const itemType: unique symbol;
declare const inputType: unique symbol;

type Locator = Record<string, string>;

/** Identifies an item, or a workflow step. */
export interface ItemResource<
	TItem,
	TInput,
	TCategory extends ItemCategoryWithStep,
	TLocator extends Locator,
	TCollectionLocator extends Locator,
> {
	category: TCategory;
	collectionPath: (locator: TCollectionLocator) => string;
	itemPath: (locator: TLocator) => string;
	/** Keys of `TLocator`, which are path params. */
	locatorKeys: ReadonlyArray<keyof TLocator & string>;
	/** Keys of `TCollectionLocator`, which are path params. */
	collectionLocatorKeys: ReadonlyArray<keyof TCollectionLocator & string>;
	readonly [itemType]?: TItem;
	readonly [inputType]?: TInput;
}

type AnyItemResource = ItemResource<any, any, ItemCategoryWithStep, any, any>;
type ItemOf<R> = R extends ItemResource<infer T, any, any, any, any> ? T : never;
type InputOf<R> = R extends ItemResource<any, infer T, any, any, any> ? T : never;
type CategoryOf<R> = R extends ItemResource<any, any, infer T, any, any> ? T : never;
type LocatorOf<R> = R extends ItemResource<any, any, any, infer T, any> ? T : never;
type CollectionLocatorOf<R> = R extends ItemResource<any, any, any, any, infer T> ? T : never;

/** Resource of a top-level item category, e.g. datasets at "/api/datasets". */
export function defineCategoryResource<TItem, TInput, TCategory extends ItemCategoryWithStep>(
	category: TCategory,
	basePath: string,
): ItemResource<TItem, TInput, TCategory, { persistentId: string }, NoParams> {
	return {
		category,
		collectionPath: () => basePath,
		collectionLocatorKeys: [],
		itemPath: ({ persistentId }) => `${basePath}/${encodeURIComponent(persistentId)}`,
		locatorKeys: ["persistentId"],
	};
}

export function defineItemResource<
	TItem,
	TInput,
	TCategory extends ItemCategoryWithStep,
	TLocator extends Locator,
	TCollectionLocator extends Locator,
>(
	resource: Omit<
		ItemResource<TItem, TInput, TCategory, TLocator, TCollectionLocator>,
		typeof itemType | typeof inputType
	>,
): ItemResource<TItem, TInput, TCategory, TLocator, TCollectionLocator> {
	return resource;
}

/** Splits params into path locator and search params. */
function split<TLocator extends Locator>(
	resource: { locatorKeys: ReadonlyArray<string> },
	params: object,
): [TLocator, Record<string, unknown>] {
	const locator: Record<string, unknown> = {};
	const searchParams: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(params)) {
		if (resource.locatorKeys.includes(key)) locator[key] = value;
		else searchParams[key] = value;
	}
	return [locator as TLocator, searchParams];
}

/* ================================================================================================
 * Params.
 * ============================================================================================== */

export type GetItemsParams = PaginationParams & {
	/**
	 * Only return approved versions. With `false`, returns the latest version visible to the
	 * current user.
	 *
	 * @default true
	 */
	approved?: boolean;
};

export type GetItemParams<TLocator extends Locator> = TLocator & {
	/**
	 * Only return the approved version, i.e. 404 for items which are not approved yet. With
	 * `false`, returns the latest version visible to the current user, which requires
	 * authentication (403 otherwise, even for approved items).
	 *
	 * @default true
	 */
	approved?: boolean;
	/**
	 * Return the current user's draft. Requires authentication.
	 *
	 * @default false
	 */
	draft?: boolean;
	/**
	 * Follow merges to the item a merged item was merged into.
	 *
	 * @default false
	 */
	redirect?: boolean;
};

export type CreateItemParams<TCollectionLocator extends Locator, TInput> = TCollectionLocator & {
	body: TInput;
	/**
	 * Create a draft, only visible to the current user.
	 *
	 * @default false
	 */
	draft?: boolean;
};

export type UpdateItemParams<TLocator extends Locator, TInput> = TLocator & {
	/**
	 * For moderators: with `true`, the new version is approved, which is also how suggested items
	 * are accepted (an unchanged body is allowed then). With `false`, it is suggested. Ignored for
	 * contributors, whose versions are always suggested.
	 *
	 * @default true
	 */
	approved?: boolean;
	body: TInput;
	/**
	 * Update the current user's draft.
	 *
	 * @default false
	 */
	draft?: boolean;
};

export type DeleteItemParams<TLocator extends Locator> = TLocator & {
	/**
	 * Delete the current user's draft.
	 *
	 * @default false
	 */
	draft?: boolean;
};

export type ItemVersionParams<TLocator extends Locator> = TLocator & { versionId: number };

export type GetItemHistoryParams<TLocator extends Locator> = TLocator & {
	/** @default true */
	approved?: boolean;
	/** @default false */
	draft?: boolean;
};

export type MergeParams = {
	/** Persistent IDs of the items to merge, of any category. */
	with: Array<string>;
};

export type DiffParams = {
	/** Version to compare, defaults to the current version of `with`. */
	otherVersionId?: number;
	/** Persistent ID of the item to compare with, of any category. */
	with: string;
};

/* ================================================================================================
 * Builders.
 * ============================================================================================== */

export function defineGetItems<R extends AnyItemResource, TKey extends string>(
	resource: R & { collectionPath: (locator: Record<string, never>) => string },
	/** Key of the items in the response, only used for typing. */
	_key: TKey,
): Endpoint<GetItemsParams, Paginated & { [K in TKey]: Array<ItemOf<R>> }> {
	return defineEndpoint((params: GetItemsParams) => {
		return {
			method: "GET",
			path: resource.collectionPath({}),
			searchParams: { ...params },
			responseType: "json",
		};
	});
}

export function defineGetItem<R extends AnyItemResource>(
	resource: R,
): Endpoint<GetItemParams<LocatorOf<R>>, ItemOf<R>> {
	return defineEndpoint((params: GetItemParams<LocatorOf<R>>) => {
		const [locator, searchParams] = split(resource, params);
		return {
			method: "GET",
			path: resource.itemPath(locator),
			searchParams: searchParams as SearchParams,
			responseType: "json",
		};
	});
}

/** Items created by contributors get status "suggested". */
export function defineCreateItem<R extends AnyItemResource>(
	resource: R,
): Endpoint<CreateItemParams<CollectionLocatorOf<R>, InputOf<R>>, ItemOf<R>> {
	return defineEndpoint((params: CreateItemParams<CollectionLocatorOf<R>, InputOf<R>>) => {
		const { body, ...rest } = params;
		const [locator, searchParams] = split({ locatorKeys: resource.collectionLocatorKeys }, rest);
		return {
			method: "POST",
			path: resource.collectionPath(locator as CollectionLocatorOf<R>),
			searchParams: searchParams as SearchParams,
			body,
			headers: jsonHeaders,
			responseType: "json",
			/** Not idempotent. */
			retries: 0,
		};
	});
}

/**
 * Creates a new version. Throws `HttpError` with status 304 when the body does not change
 * anything, except for moderators accepting a suggested item. The response body (with the
 * reason) is empty, as for any 304 response.
 */
export function defineUpdateItem<R extends AnyItemResource>(
	resource: R,
): Endpoint<UpdateItemParams<LocatorOf<R>, InputOf<R>>, ItemOf<R>> {
	return defineEndpoint((params: UpdateItemParams<LocatorOf<R>, InputOf<R>>) => {
		const { body, ...rest } = params;
		const [locator, searchParams] = split(resource, rest);
		return {
			method: "PUT",
			path: resource.itemPath(locator),
			searchParams: searchParams as SearchParams,
			body,
			headers: jsonHeaders,
			responseType: "json",
			/** Not idempotent, each update creates a new version. */
			retries: 0,
		};
	});
}

/**
 * Like update, but only changes fields included in the body. Not available in browsers: the API
 * does not allow `PATCH` in cross-origin requests.
 */
export function definePatchItem<R extends AnyItemResource>(
	resource: R,
): Endpoint<UpdateItemParams<LocatorOf<R>, Partial<InputOf<R>>>, ItemOf<R>> {
	return defineEndpoint((params: UpdateItemParams<LocatorOf<R>, Partial<InputOf<R>>>) => {
		const { body, ...rest } = params;
		const [locator, searchParams] = split(resource, rest);
		return {
			method: "PATCH",
			path: resource.itemPath(locator),
			searchParams: searchParams as SearchParams,
			body,
			headers: jsonHeaders,
			responseType: "json",
			/** Not idempotent, each update creates a new version. */
			retries: 0,
		};
	});
}

/**
 * Requires the "moderator" role, or the "contributor" role with `draft: true` for own drafts.
 *
 * Only drafts are removed. Otherwise (see `ItemCrudService.setDeleteItem` in the backend):
 *
 * - "suggested" or "ingested" items are refused, i.e. get status "disapproved"
 * - other items, including refused ones, are marked as deleted and inactive, i.e. respond with
 *   404 afterwards
 */
export function defineDeleteItem<R extends AnyItemResource>(
	resource: R,
): Endpoint<DeleteItemParams<LocatorOf<R>>, undefined> {
	return defineEndpoint((params: DeleteItemParams<LocatorOf<R>>) => {
		const [locator, searchParams] = split(resource, params);
		return {
			method: "DELETE",
			path: resource.itemPath(locator),
			searchParams: searchParams as SearchParams,
			responseType: "void",
		};
	});
}

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 */
export function defineCommitItemDraft<R extends AnyItemResource>(
	resource: R,
): Endpoint<LocatorOf<R>, ItemOf<R>> {
	return defineEndpoint((params: LocatorOf<R>) => {
		return {
			method: "POST",
			path: `${resource.itemPath(params)}/commit`,
			responseType: "json",
			/** Not idempotent, a second commit fails because the item is no longer a draft. */
			retries: 0,
		};
	});
}

/**
 * Restores a deleted item, i.e. approves and activates its current version. Requires the
 * "administrator" role.
 */
export function defineRevertItem<R extends AnyItemResource>(
	resource: R,
): Endpoint<LocatorOf<R>, ItemOf<R>> {
	return defineEndpoint((params: LocatorOf<R>) => {
		return { method: "PUT", path: `${resource.itemPath(params)}/revert`, responseType: "json" };
	});
}

/** Creates a new version from an older version. Requires the "moderator" role. */
export function defineRevertItemVersion<R extends AnyItemResource>(
	resource: R,
): Endpoint<ItemVersionParams<LocatorOf<R>>, ItemOf<R>> {
	return defineEndpoint((params: ItemVersionParams<LocatorOf<R>>) => {
		const { versionId, ...locator } = params;
		return {
			method: "PUT",
			path: `${resource.itemPath(locator as LocatorOf<R>)}/versions/${String(versionId)}/revert`,
			responseType: "json",
			/** Not idempotent, each revert creates a new version. */
			retries: 0,
		};
	});
}

export function defineGetItemVersion<R extends AnyItemResource>(
	resource: R,
): Endpoint<ItemVersionParams<LocatorOf<R>>, ItemOf<R>> {
	return defineEndpoint((params: ItemVersionParams<LocatorOf<R>>) => {
		const { versionId, ...locator } = params;
		return {
			method: "GET",
			path: `${resource.itemPath(locator as LocatorOf<R>)}/versions/${String(versionId)}`,
			responseType: "json",
		};
	});
}

/** Requires the "moderator" role, or the "contributor" role for own drafts. */
export function defineDeleteItemVersion<R extends AnyItemResource>(
	resource: R,
): Endpoint<ItemVersionParams<LocatorOf<R>>, undefined> {
	return defineEndpoint((params: ItemVersionParams<LocatorOf<R>>) => {
		const { versionId, ...locator } = params;
		return {
			method: "DELETE",
			path: `${resource.itemPath(locator as LocatorOf<R>)}/versions/${String(versionId)}`,
			responseType: "void",
		};
	});
}

/** Versions, most recent first. */
export function defineGetItemHistory<R extends AnyItemResource>(
	resource: R,
): Endpoint<GetItemHistoryParams<LocatorOf<R>>, Array<ItemHistoryEntry<CategoryOf<R>>>> {
	return defineEndpoint((params: GetItemHistoryParams<LocatorOf<R>>) => {
		const [locator, searchParams] = split(resource, params);
		return {
			method: "GET",
			path: `${resource.itemPath(locator)}/history`,
			searchParams: searchParams as SearchParams,
			responseType: "json",
		};
	});
}

/** Users who contributed to any version. */
export function defineGetItemInformationContributors<R extends AnyItemResource>(
	resource: R,
): Endpoint<LocatorOf<R>, Array<User>> {
	return defineEndpoint((params: LocatorOf<R>) => {
		return {
			method: "GET",
			path: `${resource.itemPath(params)}/information-contributors`,
			responseType: "json",
		};
	});
}

/** Users who contributed up to the given version. */
export function defineGetItemVersionInformationContributors<R extends AnyItemResource>(
	resource: R,
): Endpoint<ItemVersionParams<LocatorOf<R>>, Array<User>> {
	return defineEndpoint((params: ItemVersionParams<LocatorOf<R>>) => {
		const { versionId, ...locator } = params;
		return {
			method: "GET",
			path: `${resource.itemPath(locator as LocatorOf<R>)}/versions/${String(versionId)}/information-contributors`,
			responseType: "json",
		};
	});
}

/** Sources the item was harvested from, across all versions. */
export function defineGetItemSources<R extends AnyItemResource>(
	resource: R,
): Endpoint<LocatorOf<R>, Array<Source>> {
	return defineEndpoint((params: LocatorOf<R>) => {
		return { method: "GET", path: `${resource.itemPath(params)}/sources`, responseType: "json" };
	});
}

/** Preview of merging other items into this one, as body for `merge*`. Requires the "moderator" role. */
export function defineGetItemMerge<R extends AnyItemResource>(
	resource: R,
): Endpoint<LocatorOf<R> & MergeParams, ItemOf<R>> {
	return defineEndpoint((params: LocatorOf<R> & MergeParams) => {
		const [locator, searchParams] = split(resource, params);
		return {
			method: "GET",
			path: `${resource.itemPath(locator)}/merge`,
			searchParams: searchParams as SearchParams,
			responseType: "json",
		};
	});
}

/**
 * Merges items (of any category) into a new item of this category. The merged items redirect to
 * the new one. Requires the "moderator" role.
 */
export function defineMergeItems<R extends AnyItemResource>(
	resource: R,
): Endpoint<CollectionLocatorOf<R> & MergeParams & { body: InputOf<R> }, ItemOf<R>> {
	return defineEndpoint((params: CollectionLocatorOf<R> & MergeParams & { body: InputOf<R> }) => {
		const { body, with: ids, ...locator } = params;
		return {
			method: "POST",
			path: `${resource.collectionPath(locator as CollectionLocatorOf<R>)}/merge`,
			searchParams: { with: ids },
			body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	});
}

/** Compares the current version with another item (version), see `ItemDifferences`. */
export function defineGetItemDiff<R extends AnyItemResource>(
	resource: R,
): Endpoint<LocatorOf<R> & DiffParams, ItemDifferences<ItemOf<R>>> {
	return defineEndpoint((params: LocatorOf<R> & DiffParams) => {
		const [locator, searchParams] = split(resource, params);
		return {
			method: "GET",
			path: `${resource.itemPath(locator)}/diff`,
			searchParams: searchParams as SearchParams,
			responseType: "json",
		};
	});
}

/** Compares a version with another item (version), see `ItemDifferences`. */
export function defineGetItemVersionDiff<R extends AnyItemResource>(
	resource: R,
): Endpoint<ItemVersionParams<LocatorOf<R>> & DiffParams, ItemDifferences<ItemOf<R>>> {
	return defineEndpoint((params: ItemVersionParams<LocatorOf<R>> & DiffParams) => {
		const { versionId, ...rest } = params;
		const [locator, searchParams] = split(resource, rest);
		return {
			method: "GET",
			path: `${resource.itemPath(locator)}/versions/${String(versionId)}/diff`,
			searchParams: searchParams as SearchParams,
			responseType: "json",
		};
	});
}
