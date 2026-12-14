import type { Config, RequestOptions } from "../config.ts";
import { defineEndpoint } from "../endpoint.ts";
import { send, type ApiResponse, type RequestDescriptor } from "../request.ts";
import type {
	IsoDateTimeString,
	ItemCategoryWithStep,
	ItemContributor,
	ItemStatus,
	Property,
	Source,
	UrlString,
} from "./types.ts";

type BooleanString = "false" | "true";

export const itemSearchFacets = ["activity", "keyword", "language", "source"] as const;

export type ItemSearchFacet = (typeof itemSearchFacets)[number];

export const itemSearchSortOrders = ["label", "modified-on", "score"] as const;

export type ItemSearchSortOrder = (typeof itemSearchSortOrders)[number];

/* ================================================================================================
 * Search.
 * ============================================================================================== */

/** A type alias, not an interface, to be assignable to `Record<string, ...>`. */
export type SearchItemsParams<
	TCategory extends ItemCategoryWithStep = ItemCategoryWithStep,
	TIncludeSteps extends boolean = boolean,
> = {
	/**
	 * Enables Solr query syntax in `q`.
	 *
	 * @default false
	 */
	advanced?: boolean;
	/** Items of category "step" are only returned with `includeSteps: true`. */
	categories?: Array<TCategory>;
	/** @default false */
	includeSteps?: TIncludeSteps;
	/** @default ["score"] */
	order?: Array<ItemSearchSortOrder>;
	/**
	 * Starts at 1.
	 *
	 * @default 1
	 */
	page?: number;
	/**
	 * Must be between 1 and 100.
	 *
	 * @default 20
	 */
	perpage?: number;
	q?: string;

	/**
	 * Not in the OpenAPI spec: all fields indexed in Solr, and property types by code (e.g.
	 * "d.keyword"), can be queried via params prefixed with "d.". The API reads dashes in field
	 * names as underscores. Solr query syntax is supported, e.g.
	 * `"d.status": "(suggested OR ingested)"`.
	 *
	 * @see {@link https://github.com/SSHOC/sshoc-marketplace-backend/issues/102}
	 * @see {@link https://github.com/SSHOC/sshoc-marketplace-backend/blob/develop/etc/solr/items/conf/managed-schema}
	 */
	"d.status"?: Exclude<ItemStatus, "draft"> | (string & {});
	/** Searches on `itemContributor.username`. */
	"d.owner"?: string;
	/** Searches on `source.label`. */
	"d.source"?: string;
	/** Searches on `contributor.name`. */
	"d.contributor"?: string;
	"d.lastInfoUpdate"?: string;
	/** Searches on `externalIdentifier.id`. */
	"d.externalIdentifier"?: string;
	"d.curation-flag-coverage"?: BooleanString;
	"d.curation-flag-description"?: BooleanString;
	"d.curation-flag-merged"?: BooleanString;
	"d.curation-flag-relations"?: BooleanString;
	"d.curation-flag-url"?: BooleanString;

	/**
	 * Not in the OpenAPI spec: filters on contributors, by actor ID, and by role code, e.g.
	 * "author".
	 */
	"c.actor_id"?: number;
	"c.actor_role"?: string;

	/** Not in the OpenAPI spec: facet filters. */
	"f.activity"?: Array<string>;
	"f.keyword"?: Array<string>;
	"f.language"?: Array<string>;
	"f.source"?: Array<string>;

	/** Other indexed fields and property types, see `d.status`. */
	[key: `d.${string}`]: string | undefined;
};

interface SearchItemBase {
	accessibleAt?: Array<UrlString>;
	contributors: Array<ItemContributor>;
	description: string;
	id: number;
	label: string;
	lastInfoUpdate: IsoDateTimeString;
	/** Username of the item owner. */
	owner: string;
	persistentId: string;
	properties: Array<Property>;
	sources: Array<Source>;
	status: ItemStatus;
	thumbnailId?: string;
	/** In the OpenAPI spec, but not observed in responses. */
	version?: string;
}

interface SearchItemOfCategory<TCategory extends ItemCategoryWithStep> extends SearchItemBase {
	category: TCategory;
}

/** Discriminated union, narrows on `category`. */
export type SearchItem<TCategory extends ItemCategoryWithStep = ItemCategoryWithStep> =
	TCategory extends unknown ? SearchItemOfCategory<TCategory> : never;

export interface SearchItemsResponse<
	TCategory extends ItemCategoryWithStep = ItemCategoryWithStep,
> {
	/** Counts per category, always includes all categories (including "step"). */
	categories: Record<ItemCategoryWithStep, { checked: boolean; count: number; label: string }>;
	/** Number of items on the current page. */
	count: number;
	facets: Record<ItemSearchFacet, Record<string, { checked: boolean; count: number }>>;
	/** Total number of matching items. */
	hits: number;
	items: Array<SearchItem<TCategory>>;
	order: Array<ItemSearchSortOrder>;
	page: number;
	pages: number;
	perpage: number;
	/** Only present when `q` was provided. */
	q?: string;
}

/** Categories of returned items, given the requested `categories` and `includeSteps`. */
export type SearchItemsResultCategory<
	TCategory extends ItemCategoryWithStep,
	TIncludeSteps extends boolean,
> = TIncludeSteps extends true ? TCategory : Exclude<TCategory, "step">;

function searchItemsRequest<
	TCategory extends ItemCategoryWithStep = ItemCategoryWithStep,
	TIncludeSteps extends boolean = false,
>(
	params: SearchItemsParams<TCategory, TIncludeSteps> = {},
): RequestDescriptor<SearchItemsResponse<SearchItemsResultCategory<TCategory, TIncludeSteps>>> {
	return {
		method: "GET",
		path: "/api/item-search",
		searchParams: { ...params },
		responseType: "json",
	};
}

/**
 * Full-text and faceted search across items.
 *
 * `searchItems.request(params)` creates the request descriptor without sending it.
 *
 * @example
 * ```ts
 * const { data } = await searchItems(config, { categories: ["dataset"], q: "corpus" });
 * data.items; // Array<SearchItem<"dataset">>
 * ```
 */
export const searchItems = /* @__PURE__ */ Object.assign(
	function searchItems<
		TCategory extends ItemCategoryWithStep = ItemCategoryWithStep,
		TIncludeSteps extends boolean = false,
	>(
		config: Config,
		params: SearchItemsParams<TCategory, TIncludeSteps> = {},
		options?: RequestOptions,
	): Promise<
		ApiResponse<SearchItemsResponse<SearchItemsResultCategory<TCategory, TIncludeSteps>>>
	> {
		return send(config, searchItemsRequest(params), options);
	},
	{ request: searchItemsRequest },
);

/* ================================================================================================
 * Autocomplete.
 * ============================================================================================== */

export type AutocompleteItemsParams = {
	category?: ItemCategoryWithStep;
	/** Must not be empty. */
	q: string;
};

export interface AutocompleteItemsResponse {
	phrase: string;
	suggestions: Array<{ persistentId: string; phrase: string }>;
}

/** Search phrase suggestions. */
export const autocompleteItems = /* @__PURE__ */ defineEndpoint(
	(params: AutocompleteItemsParams): RequestDescriptor<AutocompleteItemsResponse> => {
		return {
			method: "GET",
			path: "/api/item-search/autocomplete",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);
