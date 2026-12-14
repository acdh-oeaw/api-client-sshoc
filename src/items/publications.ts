/** Publications at "/api/publications". */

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
import type { Publication, PublicationInput } from "./types.ts";

const resource = /* @__PURE__ */ defineCategoryResource<
	Publication,
	PublicationInput,
	"publication"
>("publication", "/api/publications");

/** Lists approved publications, paginated. */
export const getPublications = /* @__PURE__ */ defineGetItems(resource, "publications");

/**
 * Returns a publication, by default its current approved version. Use `approved: false` for the
 * latest version visible to the current user (requires authentication), and `draft: true` for
 * the current user's draft.
 */
export const getPublication = /* @__PURE__ */ defineGetItem(resource);

/**
 * Creates a publication. Requires the "contributor" role. Contributors' publications get status
 * "suggested", i.e. are submitted for review, unless created as draft (`draft: true`).
 */
export const createPublication = /* @__PURE__ */ defineCreateItem(resource);

/**
 * Creates a new version of a publication. Requires the "contributor" role, contributors' versions
 * get status "suggested". Moderators accept suggested publications by updating them with
 * `approved: true` (the default), an unchanged body is allowed then.
 *
 * Throws `HttpError` with status 304 (and an empty body) when the body does not change
 * anything.
 */
export const updatePublication = /* @__PURE__ */ defineUpdateItem(resource);

/**
 * Like `update`, but only changes the fields included in the body. Not available in browsers:
 * the API does not allow `PATCH` in cross-origin requests.
 */
export const patchPublication = /* @__PURE__ */ definePatchItem(resource);

/**
 * Deletes a publication. Requires the "moderator" role, also for drafts, unlike other categories.
 * Contributors cannot delete their drafts (403), and moderators only find their own drafts, so
 * contributors' publication drafts cannot be deleted.
 *
 * Only drafts are removed. Suggested or ingested publications are refused, i.e. get status
 * "disapproved"; other publications, including refused ones, are marked as deleted and respond with
 * 404 afterwards.
 */
export const deletePublication = /* @__PURE__ */ defineDeleteItem(resource);

/**
 * Commits the current user's draft. Contributors' drafts get status "suggested", i.e. are
 * submitted for review, moderators' drafts are approved.
 */
export const commitPublicationDraft = /* @__PURE__ */ defineCommitItemDraft(resource);

/** Restores a deleted publication. Requires the "administrator" role. */
export const revertPublication = /* @__PURE__ */ defineRevertItem(resource);

/** Creates a new version from an older version. Requires the "moderator" role. */
export const revertPublicationVersion = /* @__PURE__ */ defineRevertItemVersion(resource);

/** Returns a version of a publication, see `getPublicationHistory`. */
export const getPublicationVersion = /* @__PURE__ */ defineGetItemVersion(resource);

/** Deletes a version of a publication. Requires the "moderator" role, unlike other categories. */
export const deletePublicationVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);

/** Returns all versions of a publication, most recent first. */
export const getPublicationHistory = /* @__PURE__ */ defineGetItemHistory(resource);

/** Returns the users who contributed to any version of a publication. */
export const getPublicationInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);

/** Returns the users who contributed to a publication, up to the given version. */
export const getPublicationVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);

/** Returns the sources a publication was harvested from, across all versions. */
export const getPublicationSources = /* @__PURE__ */ defineGetItemSources(resource);

/**
 * Previews merging other items (of any category) into a publication, as body for `mergePublications`.
 * Requires the "moderator" role.
 */
export const getPublicationMerge = /* @__PURE__ */ defineGetItemMerge(resource);

/**
 * Merges items (of any category) into a new publication, the merged items redirect to it. Requires
 * the "moderator" role.
 */
export const mergePublications = /* @__PURE__ */ defineMergeItems(resource);

/** Compares the current version of a publication with another item, see `ItemDifferences`. */
export const getPublicationDiff = /* @__PURE__ */ defineGetItemDiff(resource);

/** Compares a version of a publication with another item, see `ItemDifferences`. */
export const getPublicationVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
