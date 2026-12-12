/**
 * Items as research products in the SKG-IF format (https://skg-if.github.io/), as json-ld. Only
 * the fields the api returns are typed.
 */

import { defineEndpoint, path } from "./endpoint.ts";
import type { RequestDescriptor } from "./request.ts";

/** Text by language code, "none" for unknown. */
export type SkgLocalizedText = Record<string, Array<string>>;

export interface SkgProduct {
	abstracts: SkgLocalizedText;
	contributions: Array<{
		/** Relative actor url, e.g. "api/actors/1". */
		by: string;
		declaredAffiliations?: Array<string>;
		role: string;
	}>;
	entity_type: "product";
	identifiers: Array<{ scheme: string; value: string }>;
	/** Url of the item in the marketplace. */
	local_identifier: string;
	manifestations: Array<{ dates: Record<string, string> }>;
	/** E.g. "research software". */
	product_type: string;
	/** Persistent ids of related items, by relation. */
	relatedProducts: Array<Record<string, Array<string>>>;
	titles: SkgLocalizedText;
}

export interface SkgPageInfo {
	entity_type: string;
	local_identifier: string;
	total_items?: number;
}

export interface SkgDocument {
	"@context": Array<unknown>;
	"@graph": Array<SkgProduct>;
	/** Pagination, empty for single products. */
	meta: {
		entity_type?: string;
		local_identifier?: string;
		next_page?: SkgPageInfo;
		part_of?: SkgPageInfo & { first_page?: SkgPageInfo; last_page?: SkgPageInfo };
		prev_page?: SkgPageInfo;
	};
}

/** The api fails (500) for `accept: application/json`. */
const headers = { accept: "application/ld+json" };

export type GetSkgProductsParams = {
	/** Starts at 1. */
	page?: number;
	page_size?: number;
};

/** Lists items as SKG-IF research products. */
export const getSkgProducts = /* @__PURE__ */ defineEndpoint(
	(params: GetSkgProductsParams): RequestDescriptor<SkgDocument> => {
		return {
			method: "GET",
			path: "/skg/products",
			searchParams: { ...params },
			headers,
			responseType: "json",
		};
	},
);

/** Returns an item as SKG-IF research product, in a document with one product. */
export const getSkgProduct = /* @__PURE__ */ defineEndpoint(
	(params: {
		/** Persistent id of the item. */
		identifier: string;
	}): RequestDescriptor<SkgDocument> => {
		return {
			method: "GET",
			path: path`/skg/products/${params.identifier}`,
			headers,
			responseType: "json",
		};
	},
);
