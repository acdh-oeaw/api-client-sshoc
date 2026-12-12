/** Workflows at "/api/workflows". */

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
import type { Workflow, WorkflowInput } from "./types.ts";

const resource = /* @__PURE__ */ defineCategoryResource<Workflow, WorkflowInput, "workflow">(
	"workflow",
	"/api/workflows",
);

/** Lists approved workflows, paginated. */
export const getWorkflows = /* @__PURE__ */ defineGetItems(resource, "workflows");

/**
 * Returns a workflow, by default its current approved version. Use `approved: false` for the
 * latest version visible to the current user (requires authentication), and `draft: true` for
 * the current user's draft.
 */
export const getWorkflow = /* @__PURE__ */ defineGetItem(resource);

/**
 * Creates a workflow. Requires the "contributor" role. Contributors' workflows get status
 * "suggested", i.e. are submitted for review, unless created as draft (`draft: true`).
 */
export const createWorkflow = /* @__PURE__ */ defineCreateItem(resource);

/**
 * Creates a new version of a workflow. Requires the "contributor" role, contributors' versions
 * get status "suggested". Moderators accept suggested workflows by updating them with
 * `approved: true` (the default), an unchanged body is allowed then.
 *
 * Throws `HttpError` with status 304 (and an empty body) when the body does not change
 * anything.
 */
export const updateWorkflow = /* @__PURE__ */ defineUpdateItem(resource);

/**
 * Like `update`, but only changes the fields included in the body. Not available in browsers:
 * the api does not allow `PATCH` in cross-origin requests.
 */
export const patchWorkflow = /* @__PURE__ */ definePatchItem(resource);

/**
 * Deletes a workflow. Requires the "moderator" role, or the "contributor" role for the current user's drafts
 * (`draft: true`).
 *
 * Only drafts are removed. Suggested or ingested workflows are refused, i.e. get status
 * "disapproved"; other workflows, including refused ones, are marked as deleted and respond with
 * 404 afterwards.
 */
export const deleteWorkflow = /* @__PURE__ */ defineDeleteItem(resource);

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 */
export const commitWorkflowDraft = /* @__PURE__ */ defineCommitItemDraft(resource);

/** Restores a deleted workflow. Requires the "administrator" role. */
export const revertWorkflow = /* @__PURE__ */ defineRevertItem(resource);

/** Creates a new version from an older version. Requires the "moderator" role. */
export const revertWorkflowVersion = /* @__PURE__ */ defineRevertItemVersion(resource);

/** Returns a version of a workflow, see `getWorkflowHistory`. */
export const getWorkflowVersion = /* @__PURE__ */ defineGetItemVersion(resource);

/** Deletes a version of a workflow. */
export const deleteWorkflowVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);

/** Returns all versions of a workflow, most recent first. */
export const getWorkflowHistory = /* @__PURE__ */ defineGetItemHistory(resource);

/** Returns the users who contributed to any version of a workflow. */
export const getWorkflowInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);

/** Returns the users who contributed to a workflow, up to the given version. */
export const getWorkflowVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);

/** Returns the sources a workflow was harvested from, across all versions. */
export const getWorkflowSources = /* @__PURE__ */ defineGetItemSources(resource);

/**
 * Previews merging other items (of any category) into a workflow, as body for `mergeWorkflows`.
 * Requires the "moderator" role.
 */
export const getWorkflowMerge = /* @__PURE__ */ defineGetItemMerge(resource);

/**
 * Merges items (of any category) into a new workflow, the merged items redirect to it. Requires
 * the "moderator" role.
 */
export const mergeWorkflows = /* @__PURE__ */ defineMergeItems(resource);

/** Compares the current version of a workflow with another item, see `ItemDifferences`. */
export const getWorkflowDiff = /* @__PURE__ */ defineGetItemDiff(resource);

/** Compares a version of a workflow with another item, see `ItemDifferences`. */
export const getWorkflowVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
