/** Datasets at "/api/datasets". */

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
import type { Dataset, DatasetInput } from "./types.ts";

const resource = /* @__PURE__ */ defineCategoryResource<Dataset, DatasetInput, "dataset">(
	"dataset",
	"/api/datasets",
);

/** Lists approved datasets, paginated. */
export const getDatasets = /* @__PURE__ */ defineGetItems(resource, "datasets");

/**
 * Returns a dataset, by default its current approved version. Use `approved: false` for the
 * latest version visible to the current user (requires authentication), and `draft: true` for
 * the current user's draft.
 */
export const getDataset = /* @__PURE__ */ defineGetItem(resource);

/**
 * Creates a dataset. Requires the "contributor" role. Contributors' datasets get status
 * "suggested", i.e. are submitted for review, unless created as draft (`draft: true`).
 */
export const createDataset = /* @__PURE__ */ defineCreateItem(resource);

/**
 * Creates a new version of a dataset. Requires the "contributor" role, contributors' versions
 * get status "suggested". Moderators accept suggested datasets by updating them with
 * `approved: true` (the default), an unchanged body is allowed then.
 *
 * Throws `HttpError` with status 304 (and an empty body) when the body does not change
 * anything.
 */
export const updateDataset = /* @__PURE__ */ defineUpdateItem(resource);

/**
 * Like `update`, but only changes the fields included in the body. Not available in browsers:
 * the api does not allow `PATCH` in cross-origin requests.
 */
export const patchDataset = /* @__PURE__ */ definePatchItem(resource);

/**
 * Deletes a dataset. Requires the "moderator" role, or the "contributor" role for the current user's drafts
 * (`draft: true`).
 *
 * Only drafts are removed. Suggested or ingested datasets are refused, i.e. get status
 * "disapproved"; other datasets, including refused ones, are marked as deleted and respond with
 * 404 afterwards.
 */
export const deleteDataset = /* @__PURE__ */ defineDeleteItem(resource);

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 */
export const commitDatasetDraft = /* @__PURE__ */ defineCommitItemDraft(resource);

/** Restores a deleted dataset. Requires the "administrator" role. */
export const revertDataset = /* @__PURE__ */ defineRevertItem(resource);

/** Creates a new version from an older version. Requires the "moderator" role. */
export const revertDatasetVersion = /* @__PURE__ */ defineRevertItemVersion(resource);

/** Returns a version of a dataset, see `getDatasetHistory`. */
export const getDatasetVersion = /* @__PURE__ */ defineGetItemVersion(resource);

/** Deletes a version of a dataset. */
export const deleteDatasetVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);

/** Returns all versions of a dataset, most recent first. */
export const getDatasetHistory = /* @__PURE__ */ defineGetItemHistory(resource);

/** Returns the users who contributed to any version of a dataset. */
export const getDatasetInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);

/** Returns the users who contributed to a dataset, up to the given version. */
export const getDatasetVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);

/** Returns the sources a dataset was harvested from, across all versions. */
export const getDatasetSources = /* @__PURE__ */ defineGetItemSources(resource);

/**
 * Previews merging other items (of any category) into a dataset, as body for `mergeDatasets`.
 * Requires the "moderator" role.
 */
export const getDatasetMerge = /* @__PURE__ */ defineGetItemMerge(resource);

/**
 * Merges items (of any category) into a new dataset, the merged items redirect to it. Requires
 * the "moderator" role.
 */
export const mergeDatasets = /* @__PURE__ */ defineMergeItems(resource);

/** Compares the current version of a dataset with another item, see `ItemDifferences`. */
export const getDatasetDiff = /* @__PURE__ */ defineGetItemDiff(resource);

/** Compares a version of a dataset with another item, see `ItemDifferences`. */
export const getDatasetVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
