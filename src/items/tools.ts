/**
 * Tools and services.
 *
 * Permissions (not in the openapi spec, verified against the api):
 *
 * - reading approved items is public
 * - creating and updating requires the "contributor" role, items created or updated by
 *   contributors get status "suggested", and are only visible to them and moderators, with
 *   `approved: false`
 * - review: contributors create drafts (`draft: true`), and submit them with `commitToolDraft`;
 *   moderators accept suggested items with `updateTool`, and reject them with `deleteTool`
 * - deleting requires the "moderator" role, except for deleting one's own drafts, and refuses
 *   suggested items instead of deleting them, see `deleteTool`
 */

import type { Config, RequestOptions } from "../config.ts";
import { send, type ApiResponse, type RequestDescriptor } from "../request.ts";
import type { Paginated, PaginationParams, Tool, ToolInput } from "./types.ts";

const basePath = "/api/tools-services";

function itemPath(persistentId: string): string {
	return `${basePath}/${encodeURIComponent(persistentId)}`;
}

const jsonHeaders = { "content-type": "application/json" };

/* ================================================================================================
 * List.
 * ============================================================================================== */

export type GetToolsParams = PaginationParams & {
	/**
	 * Only return approved versions. With `false`, returns the latest version visible to the
	 * current user.
	 *
	 * @default true
	 */
	approved?: boolean;
};

export interface GetToolsResponse extends Paginated {
	tools: Array<Tool>;
}

function getToolsRequest(params: GetToolsParams = {}): RequestDescriptor<GetToolsResponse> {
	return { method: "GET", path: basePath, searchParams: { ...params }, responseType: "json" };
}

export const getTools = /* @__PURE__ */ Object.assign(
	function getTools(
		config: Config,
		params: GetToolsParams = {},
		options?: RequestOptions,
	): Promise<ApiResponse<GetToolsResponse>> {
		return send(config, getToolsRequest(params), options);
	},
	{ request: getToolsRequest },
);

/* ================================================================================================
 * Read.
 * ============================================================================================== */

export type GetToolParams = {
	/**
	 * Only return the approved version, i.e. 404 for items which are not approved yet. With
	 * `false`, returns the latest version visible to the current user.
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
	persistentId: string;
	/**
	 * Follow merges to the item a merged item was merged into.
	 *
	 * @default false
	 */
	redirect?: boolean;
};

function getToolRequest(params: GetToolParams): RequestDescriptor<Tool> {
	const { persistentId, ...searchParams } = params;
	return { method: "GET", path: itemPath(persistentId), searchParams, responseType: "json" };
}

export const getTool = /* @__PURE__ */ Object.assign(
	function getTool(
		config: Config,
		params: GetToolParams,
		options?: RequestOptions,
	): Promise<ApiResponse<Tool>> {
		return send(config, getToolRequest(params), options);
	},
	{ request: getToolRequest },
);

/* ================================================================================================
 * Create.
 * ============================================================================================== */

export type CreateToolParams = {
	body: ToolInput;
	/**
	 * Create a draft, only visible to the current user.
	 *
	 * @default false
	 */
	draft?: boolean;
};

function createToolRequest(params: CreateToolParams): RequestDescriptor<Tool> {
	const { body, ...searchParams } = params;
	return {
		method: "POST",
		path: basePath,
		searchParams,
		body,
		headers: jsonHeaders,
		responseType: "json",
		/** Not idempotent. */
		retries: 0,
	};
}

/** Requires the "contributor" role. Items created by contributors get status "suggested". */
export const createTool = /* @__PURE__ */ Object.assign(
	function createTool(
		config: Config,
		params: CreateToolParams,
		options?: RequestOptions,
	): Promise<ApiResponse<Tool>> {
		return send(config, createToolRequest(params), options);
	},
	{ request: createToolRequest },
);

/* ================================================================================================
 * Update.
 * ============================================================================================== */

export type UpdateToolParams = {
	/**
	 * For moderators: with `true`, the new version is approved, which is also how suggested items
	 * are accepted (an unchanged body is allowed then). With `false`, it is suggested. Ignored for
	 * contributors, whose versions are always suggested.
	 *
	 * @default true
	 */
	approved?: boolean;
	/** Replaces the whole item. */
	body: ToolInput;
	/**
	 * Update the current user's draft.
	 *
	 * @default false
	 */
	draft?: boolean;
	persistentId: string;
};

function updateToolRequest(params: UpdateToolParams): RequestDescriptor<Tool> {
	const { body, persistentId, ...searchParams } = params;
	return {
		method: "PUT",
		path: itemPath(persistentId),
		searchParams,
		body,
		headers: jsonHeaders,
		responseType: "json",
	};
}

/**
 * Requires the "contributor" role. Creates a new version.
 *
 * Throws `HttpError` with status 304 when the body does not change anything, except for
 * moderators accepting a suggested item. The response body (with the reason) is empty, as for
 * any 304 response.
 */
export const updateTool = /* @__PURE__ */ Object.assign(
	function updateTool(
		config: Config,
		params: UpdateToolParams,
		options?: RequestOptions,
	): Promise<ApiResponse<Tool>> {
		return send(config, updateToolRequest(params), options);
	},
	{ request: updateToolRequest },
);

/* ================================================================================================
 * Delete.
 * ============================================================================================== */

export type DeleteToolParams = {
	/**
	 * Delete the current user's draft.
	 *
	 * @default false
	 */
	draft?: boolean;
	persistentId: string;
};

function deleteToolRequest(params: DeleteToolParams): RequestDescriptor<undefined> {
	const { persistentId, ...searchParams } = params;
	return { method: "DELETE", path: itemPath(persistentId), searchParams, responseType: "void" };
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
export const deleteTool = /* @__PURE__ */ Object.assign(
	function deleteTool(
		config: Config,
		params: DeleteToolParams,
		options?: RequestOptions,
	): Promise<ApiResponse<undefined>> {
		return send(config, deleteToolRequest(params), options);
	},
	{ request: deleteToolRequest },
);

/* ================================================================================================
 * Commit draft.
 * ============================================================================================== */

export type CommitToolDraftParams = {
	persistentId: string;
};

function commitToolDraftRequest(params: CommitToolDraftParams): RequestDescriptor<Tool> {
	return {
		method: "POST",
		path: `${itemPath(params.persistentId)}/commit`,
		responseType: "json",
		/** Not idempotent, a second commit fails because the item is no longer a draft. */
		retries: 0,
	};
}

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 *
 * Upstream operation id is "publishTool".
 */
export const commitToolDraft = /* @__PURE__ */ Object.assign(
	function commitToolDraft(
		config: Config,
		params: CommitToolDraftParams,
		options?: RequestOptions,
	): Promise<ApiResponse<Tool>> {
		return send(config, commitToolDraftRequest(params), options);
	},
	{ request: commitToolDraftRequest },
);
