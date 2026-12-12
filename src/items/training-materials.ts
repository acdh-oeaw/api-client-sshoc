/** Training materials at "/api/training-materials", see `./item-endpoints.ts` for permissions and the review flow. */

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

export const getTrainingMaterials = /* @__PURE__ */ defineGetItems(resource, "trainingMaterials");
export const getTrainingMaterial = /* @__PURE__ */ defineGetItem(resource);
export const createTrainingMaterial = /* @__PURE__ */ defineCreateItem(resource);
export const updateTrainingMaterial = /* @__PURE__ */ defineUpdateItem(resource);
export const patchTrainingMaterial = /* @__PURE__ */ definePatchItem(resource);
export const deleteTrainingMaterial = /* @__PURE__ */ defineDeleteItem(resource);
export const commitTrainingMaterialDraft = /* @__PURE__ */ defineCommitItemDraft(resource);
export const revertTrainingMaterial = /* @__PURE__ */ defineRevertItem(resource);
export const revertTrainingMaterialVersion = /* @__PURE__ */ defineRevertItemVersion(resource);
export const getTrainingMaterialVersion = /* @__PURE__ */ defineGetItemVersion(resource);
export const deleteTrainingMaterialVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);
export const getTrainingMaterialHistory = /* @__PURE__ */ defineGetItemHistory(resource);
export const getTrainingMaterialInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);
export const getTrainingMaterialVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);
export const getTrainingMaterialSources = /* @__PURE__ */ defineGetItemSources(resource);
export const getTrainingMaterialMerge = /* @__PURE__ */ defineGetItemMerge(resource);
export const mergeTrainingMaterials = /* @__PURE__ */ defineMergeItems(resource);
export const getTrainingMaterialDiff = /* @__PURE__ */ defineGetItemDiff(resource);
export const getTrainingMaterialVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
