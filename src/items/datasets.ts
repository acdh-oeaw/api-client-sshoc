/** Datasets at "/api/datasets", see `./item-endpoints.ts` for permissions and the review flow. */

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

export const getDatasets = /* @__PURE__ */ defineGetItems(resource, "datasets");
export const getDataset = /* @__PURE__ */ defineGetItem(resource);
export const createDataset = /* @__PURE__ */ defineCreateItem(resource);
export const updateDataset = /* @__PURE__ */ defineUpdateItem(resource);
export const patchDataset = /* @__PURE__ */ definePatchItem(resource);
export const deleteDataset = /* @__PURE__ */ defineDeleteItem(resource);
export const commitDatasetDraft = /* @__PURE__ */ defineCommitItemDraft(resource);
export const revertDataset = /* @__PURE__ */ defineRevertItem(resource);
export const revertDatasetVersion = /* @__PURE__ */ defineRevertItemVersion(resource);
export const getDatasetVersion = /* @__PURE__ */ defineGetItemVersion(resource);
export const deleteDatasetVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);
export const getDatasetHistory = /* @__PURE__ */ defineGetItemHistory(resource);
export const getDatasetInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);
export const getDatasetVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);
export const getDatasetSources = /* @__PURE__ */ defineGetItemSources(resource);
export const getDatasetMerge = /* @__PURE__ */ defineGetItemMerge(resource);
export const mergeDatasets = /* @__PURE__ */ defineMergeItems(resource);
export const getDatasetDiff = /* @__PURE__ */ defineGetItemDiff(resource);
export const getDatasetVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
