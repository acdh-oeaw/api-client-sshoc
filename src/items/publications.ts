/** Publications at "/api/publications", see `./item-endpoints.ts` for permissions and the review flow. */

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

export const getPublications = /* @__PURE__ */ defineGetItems(resource, "publications");
export const getPublication = /* @__PURE__ */ defineGetItem(resource);
export const createPublication = /* @__PURE__ */ defineCreateItem(resource);
export const updatePublication = /* @__PURE__ */ defineUpdateItem(resource);
export const patchPublication = /* @__PURE__ */ definePatchItem(resource);
export const deletePublication = /* @__PURE__ */ defineDeleteItem(resource);
export const commitPublicationDraft = /* @__PURE__ */ defineCommitItemDraft(resource);
export const revertPublication = /* @__PURE__ */ defineRevertItem(resource);
export const revertPublicationVersion = /* @__PURE__ */ defineRevertItemVersion(resource);
export const getPublicationVersion = /* @__PURE__ */ defineGetItemVersion(resource);
export const deletePublicationVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);
export const getPublicationHistory = /* @__PURE__ */ defineGetItemHistory(resource);
export const getPublicationInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);
export const getPublicationVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);
export const getPublicationSources = /* @__PURE__ */ defineGetItemSources(resource);
export const getPublicationMerge = /* @__PURE__ */ defineGetItemMerge(resource);
export const mergePublications = /* @__PURE__ */ defineMergeItems(resource);
export const getPublicationDiff = /* @__PURE__ */ defineGetItemDiff(resource);
export const getPublicationVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
