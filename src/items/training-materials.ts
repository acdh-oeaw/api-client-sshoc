/** Training materials at "/api/training-materials". */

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
import type { TrainingMaterial, TrainingMaterialInput } from "./types.ts";

const resource = /* @__PURE__ */ defineCategoryResource<
	TrainingMaterial,
	TrainingMaterialInput,
	"training-material"
>("training-material", "/api/training-materials");

/** Lists approved training materials, paginated. */
export const getTrainingMaterials = /* @__PURE__ */ defineGetItems(resource, "trainingMaterials");

/**
 * Returns a training material, by default its current approved version. Use `approved: false` for the
 * latest version visible to the current user (requires authentication), and `draft: true` for
 * the current user's draft.
 */
export const getTrainingMaterial = /* @__PURE__ */ defineGetItem(resource);

/**
 * Creates a training material. Requires the "contributor" role. Contributors' training materials get status
 * "suggested", i.e. are submitted for review, unless created as draft (`draft: true`).
 */
export const createTrainingMaterial = /* @__PURE__ */ defineCreateItem(resource);

/**
 * Creates a new version of a training material. Requires the "contributor" role, contributors' versions
 * get status "suggested". Moderators accept suggested training materials by updating them with
 * `approved: true` (the default), an unchanged body is allowed then.
 *
 * Throws `HttpError` with status 304 (and an empty body) when the body does not change
 * anything.
 */
export const updateTrainingMaterial = /* @__PURE__ */ defineUpdateItem(resource);

/**
 * Like `update`, but only changes the fields included in the body. Not available in browsers:
 * the API does not allow `PATCH` in cross-origin requests.
 */
export const patchTrainingMaterial = /* @__PURE__ */ definePatchItem(resource);

/**
 * Deletes a training material. Requires the "moderator" role, or the "contributor" role for the current user's drafts
 * (`draft: true`).
 *
 * Only drafts are removed. Suggested or ingested training materials are refused, i.e. get status
 * "disapproved"; other training materials, including refused ones, are marked as deleted and respond with
 * 404 afterwards.
 */
export const deleteTrainingMaterial = /* @__PURE__ */ defineDeleteItem(resource);

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 */
export const commitTrainingMaterialDraft = /* @__PURE__ */ defineCommitItemDraft(resource);

/** Restores a deleted training material. Requires the "administrator" role. */
export const revertTrainingMaterial = /* @__PURE__ */ defineRevertItem(resource);

/** Creates a new version from an older version. Requires the "moderator" role. */
export const revertTrainingMaterialVersion = /* @__PURE__ */ defineRevertItemVersion(resource);

/** Returns a version of a training material, see `getTrainingMaterialHistory`. */
export const getTrainingMaterialVersion = /* @__PURE__ */ defineGetItemVersion(resource);

/** Deletes a version of a training material. */
export const deleteTrainingMaterialVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);

/** Returns all versions of a training material, most recent first. */
export const getTrainingMaterialHistory = /* @__PURE__ */ defineGetItemHistory(resource);

/** Returns the users who contributed to any version of a training material. */
export const getTrainingMaterialInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);

/** Returns the users who contributed to a training material, up to the given version. */
export const getTrainingMaterialVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);

/** Returns the sources a training material was harvested from, across all versions. */
export const getTrainingMaterialSources = /* @__PURE__ */ defineGetItemSources(resource);

/**
 * Previews merging other items (of any category) into a training material, as body for `mergeTrainingMaterials`.
 * Requires the "moderator" role.
 */
export const getTrainingMaterialMerge = /* @__PURE__ */ defineGetItemMerge(resource);

/**
 * Merges items (of any category) into a new training material, the merged items redirect to it. Requires
 * the "moderator" role.
 */
export const mergeTrainingMaterials = /* @__PURE__ */ defineMergeItems(resource);

/** Compares the current version of a training material with another item, see `ItemDifferences`. */
export const getTrainingMaterialDiff = /* @__PURE__ */ defineGetItemDiff(resource);

/** Compares a version of a training material with another item, see `ItemDifferences`. */
export const getTrainingMaterialVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
