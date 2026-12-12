/** Tools and services at "/api/tools-services". */

import {
	defineCategoryResource,
	defineCommitItemDraft,
	defineCreateItem,
	defineDeleteItem,
	defineDeleteItemVersion,
	defineGetItem,
	defineGetItemDiff,
	defineGetItemHistory,
	defineGetItemInformationContributors,
	defineGetItemMerge,
	defineGetItems,
	defineGetItemSources,
	defineGetItemVersion,
	defineGetItemVersionDiff,
	defineGetItemVersionInformationContributors,
	defineMergeItems,
	definePatchItem,
	defineRevertItem,
	defineRevertItemVersion,
	defineUpdateItem,
} from "./item-endpoints.ts";
import type { Tool, ToolInput } from "./types.ts";

const resource = /* @__PURE__ */ defineCategoryResource<Tool, ToolInput, "tool-or-service">(
	"tool-or-service",
	"/api/tools-services",
);

/** Lists approved tools and services, paginated. */
export const getTools = /* @__PURE__ */ defineGetItems(resource, "tools");

/**
 * Returns a tool or service, by default its current approved version. Use `approved: false` for the
 * latest version visible to the current user (requires authentication), and `draft: true` for
 * the current user's draft.
 */
export const getTool = /* @__PURE__ */ defineGetItem(resource);

/**
 * Creates a tool or service. Requires the "contributor" role. Contributors' tools and services get status
 * "suggested", i.e. are submitted for review, unless created as draft (`draft: true`).
 */
export const createTool = /* @__PURE__ */ defineCreateItem(resource);

/**
 * Creates a new version of a tool or service. Requires the "contributor" role, contributors' versions
 * get status "suggested". Moderators accept suggested tools and services by updating them with
 * `approved: true` (the default), an unchanged body is allowed then.
 *
 * Throws `HttpError` with status 304 (and an empty body) when the body does not change
 * anything.
 */
export const updateTool = /* @__PURE__ */ defineUpdateItem(resource);

/**
 * Like `update`, but only changes the fields included in the body. Not available in browsers:
 * the api does not allow `PATCH` in cross-origin requests.
 */
export const patchTool = /* @__PURE__ */ definePatchItem(resource);

/**
 * Deletes a tool or service. Requires the "moderator" role, or the "contributor" role for the current user's drafts
 * (`draft: true`).
 *
 * Only drafts are removed. Suggested or ingested tools and services are refused, i.e. get status
 * "disapproved"; other tools and services, including refused ones, are marked as deleted and respond with
 * 404 afterwards.
 */
export const deleteTool = /* @__PURE__ */ defineDeleteItem(resource);

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 */
export const commitToolDraft = /* @__PURE__ */ defineCommitItemDraft(resource);

/** Restores a deleted tool or service. Requires the "administrator" role. */
export const revertTool = /* @__PURE__ */ defineRevertItem(resource);

/** Creates a new version from an older version. Requires the "moderator" role. */
export const revertToolVersion = /* @__PURE__ */ defineRevertItemVersion(resource);

/** Returns a version of a tool or service, see `getToolHistory`. */
export const getToolVersion = /* @__PURE__ */ defineGetItemVersion(resource);

/** Deletes a version of a tool or service. */
export const deleteToolVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);

/** Returns all versions of a tool or service, most recent first. */
export const getToolHistory = /* @__PURE__ */ defineGetItemHistory(resource);

/** Returns the users who contributed to any version of a tool or service. */
export const getToolInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);

/** Returns the users who contributed to a tool or service, up to the given version. */
export const getToolVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);

/** Returns the sources a tool or service was harvested from, across all versions. */
export const getToolSources = /* @__PURE__ */ defineGetItemSources(resource);

/**
 * Previews merging other items (of any category) into a tool or service, as body for `mergeTools`.
 * Requires the "moderator" role.
 */
export const getToolMerge = /* @__PURE__ */ defineGetItemMerge(resource);

/**
 * Merges items (of any category) into a new tool or service, the merged items redirect to it. Requires
 * the "moderator" role.
 */
export const mergeTools = /* @__PURE__ */ defineMergeItems(resource);

/** Compares the current version of a tool or service with another item, see `ItemDifferences`. */
export const getToolDiff = /* @__PURE__ */ defineGetItemDiff(resource);

/** Compares a version of a tool or service with another item, see `ItemDifferences`. */
export const getToolVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
