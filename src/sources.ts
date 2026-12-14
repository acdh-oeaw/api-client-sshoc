/** Sources, i.e. external catalogues items are harvested from. See `getSourceItems` for their items. */

import { defineEndpoint, jsonHeaders, path } from "./endpoint.ts";
import type { Paginated, PaginationParams, Source, UrlString } from "./items/types.ts";
import type { RequestDescriptor } from "./request.ts";

export interface SourceInput {
	label: string;
	url: UrlString;
	/** Uses "{source-item-id}" as placeholder. */
	urlTemplate: string;
}

export interface SourceList extends Paginated {
	sources: Array<Source>;
}

export type GetSourcesParams = PaginationParams & {
	order?: "date" | "name";
	q?: string;
};

/** Lists sources. */
export const getSources = /* @__PURE__ */ defineEndpoint(
	(params: GetSourcesParams): RequestDescriptor<SourceList> => {
		return {
			method: "GET",
			path: "/api/sources",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type SourceParams = { id: number };

/** Returns a source. */
export const getSource = /* @__PURE__ */ defineEndpoint(
	(params: SourceParams): RequestDescriptor<Source> => {
		return { method: "GET", path: path`/api/sources/${params.id}`, responseType: "json" };
	},
);

/** Creates a source. Requires the "moderator" or "system-contributor" role. */
export const createSource = /* @__PURE__ */ defineEndpoint(
	(params: { body: SourceInput }): RequestDescriptor<Source> => {
		return {
			method: "POST",
			path: "/api/sources",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates a source. Requires the "moderator" or "system-contributor" role. */
export const updateSource = /* @__PURE__ */ defineEndpoint(
	(params: SourceParams & { body: SourceInput }): RequestDescriptor<Source> => {
		return {
			method: "PUT",
			path: path`/api/sources/${params.id}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes a source. Requires the "moderator" role. */
export const deleteSource = /* @__PURE__ */ defineEndpoint(
	(params: SourceParams): RequestDescriptor<undefined> => {
		return { method: "DELETE", path: path`/api/sources/${params.id}`, responseType: "void" };
	},
);
