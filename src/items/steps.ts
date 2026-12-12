/**
 * Workflow steps at "/api/workflows/{workflowPersistentId}/steps", see `./item-endpoints.ts` for
 * permissions and the review flow. Steps are committed and reverted with their workflow.
 */

import {
	defineCreateItem,
	defineDeleteItem,
	defineDeleteItemVersion,
	defineGetItem,
	defineGetItemDiff,
	defineGetItemHistory,
	defineGetItemInformationContributors,
	defineGetItemMerge,
	defineGetItemSources,
	defineGetItemVersion,
	defineGetItemVersionDiff,
	defineGetItemVersionInformationContributors,
	defineItemResource,
	defineMergeItems,
	definePatchItem,
	defineRevertItemVersion,
	defineUpdateItem,
} from "./item-endpoints.ts";
import type { Step, StepInput } from "./types.ts";

function stepsPath(workflowPersistentId: string): string {
	return `/api/workflows/${encodeURIComponent(workflowPersistentId)}/steps`;
}

function stepPath(workflowPersistentId: string, persistentId: string): string {
	return `${stepsPath(workflowPersistentId)}/${encodeURIComponent(persistentId)}`;
}

const resource = /* @__PURE__ */ defineItemResource<
	Step,
	StepInput,
	"step",
	{ persistentId: string; workflowPersistentId: string },
	{ workflowPersistentId: string }
>({
	category: "step",
	collectionPath: ({ workflowPersistentId }) => stepsPath(workflowPersistentId),
	collectionLocatorKeys: ["workflowPersistentId"],
	itemPath: ({ persistentId, workflowPersistentId }) =>
		stepPath(workflowPersistentId, persistentId),
	locatorKeys: ["persistentId", "workflowPersistentId"],
});

/** Substeps are created in their parent step. */
const substepResource = /* @__PURE__ */ defineItemResource<
	Step,
	StepInput,
	"step",
	{ persistentId: string; workflowPersistentId: string },
	{ stepPersistentId: string; workflowPersistentId: string }
>({
	category: "step",
	collectionPath: ({ stepPersistentId, workflowPersistentId }) =>
		`${stepPath(workflowPersistentId, stepPersistentId)}/steps`,
	collectionLocatorKeys: ["stepPersistentId", "workflowPersistentId"],
	itemPath: ({ persistentId, workflowPersistentId }) =>
		stepPath(workflowPersistentId, persistentId),
	locatorKeys: ["persistentId", "workflowPersistentId"],
});

/**
 * Returns a step, by default its current approved version. Use `approved: false` for the
 * latest version visible to the current user (requires authentication), and `draft: true` for
 * the current user's draft.
 */
export const getStep = /* @__PURE__ */ defineGetItem(resource);

/**
 * Adds a step to a workflow, at position `stepNo` (starting at 1), or at the end. Requires the
 * "contributor" role, and creates a new version of the workflow.
 */
export const createStep = /* @__PURE__ */ defineCreateItem(resource);

/**
 * Adds a substep to a step, at position `stepNo` (starting at 1), or at the end. Requires the
 * "contributor" role, and creates a new version of the workflow.
 */
export const createSubstep = /* @__PURE__ */ defineCreateItem(substepResource);

/**
 * Creates a new version of a step. Requires the "contributor" role, contributors' versions
 * get status "suggested". Moderators accept suggested steps by updating them with
 * `approved: true` (the default), an unchanged body is allowed then.
 *
 * Throws `HttpError` with status 304 (and an empty body) when the body does not change
 * anything.
 */
export const updateStep = /* @__PURE__ */ defineUpdateItem(resource);

/**
 * Like `update`, but only changes the fields included in the body. Not available in browsers:
 * the api does not allow `PATCH` in cross-origin requests.
 */
export const patchStep = /* @__PURE__ */ definePatchItem(resource);

/**
 * Deletes a step. Requires the "moderator" role, or the "contributor" role for the current user's drafts
 * (`draft: true`).
 *
 * Only drafts are removed. Suggested or ingested steps are refused, i.e. get status
 * "disapproved"; other steps, including refused ones, are marked as deleted and respond with
 * 404 afterwards.
 */
export const deleteStep = /* @__PURE__ */ defineDeleteItem(resource);

/** Creates a new version from an older version. Requires the "moderator" role. */
export const revertStepVersion = /* @__PURE__ */ defineRevertItemVersion(resource);

/** Returns a version of a step, see `getStepHistory`. */
export const getStepVersion = /* @__PURE__ */ defineGetItemVersion(resource);

/** Deletes a version of a step. */
export const deleteStepVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);

/** Returns all versions of a step, most recent first. */
export const getStepHistory = /* @__PURE__ */ defineGetItemHistory(resource);

/** Returns the users who contributed to any version of a step. */
export const getStepInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);

/** Returns the users who contributed to a step, up to the given version. */
export const getStepVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);

/** Returns the sources a step was harvested from, across all versions. */
export const getStepSources = /* @__PURE__ */ defineGetItemSources(resource);

/**
 * Previews merging other items (of any category) into a step, as body for `mergeSteps`.
 * Requires the "moderator" role.
 */
export const getStepMerge = /* @__PURE__ */ defineGetItemMerge(resource);

/**
 * Merges items (of any category) into a new step of the workflow, the merged items redirect to
 * it. Requires the "moderator" role.
 */
export const mergeSteps = /* @__PURE__ */ defineMergeItems(resource);

/** Compares the current version of a step with another item, see `ItemDifferences`. */
export const getStepDiff = /* @__PURE__ */ defineGetItemDiff(resource);

/** Compares a version of a step with another item, see `ItemDifferences`. */
export const getStepVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
