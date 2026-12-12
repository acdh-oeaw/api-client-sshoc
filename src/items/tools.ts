/** Tools at "/api/tools-services", see `./item-endpoints.ts` for permissions and the review flow. */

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

export const getTools = /* @__PURE__ */ defineGetItems(resource, "tools");
export const getTool = /* @__PURE__ */ defineGetItem(resource);
export const createTool = /* @__PURE__ */ defineCreateItem(resource);
export const updateTool = /* @__PURE__ */ defineUpdateItem(resource);
export const patchTool = /* @__PURE__ */ definePatchItem(resource);
export const deleteTool = /* @__PURE__ */ defineDeleteItem(resource);
export const commitToolDraft = /* @__PURE__ */ defineCommitItemDraft(resource);
export const revertTool = /* @__PURE__ */ defineRevertItem(resource);
export const revertToolVersion = /* @__PURE__ */ defineRevertItemVersion(resource);
export const getToolVersion = /* @__PURE__ */ defineGetItemVersion(resource);
export const deleteToolVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);
export const getToolHistory = /* @__PURE__ */ defineGetItemHistory(resource);
export const getToolInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);
export const getToolVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);
export const getToolSources = /* @__PURE__ */ defineGetItemSources(resource);
export const getToolMerge = /* @__PURE__ */ defineGetItemMerge(resource);
export const mergeTools = /* @__PURE__ */ defineMergeItems(resource);
export const getToolDiff = /* @__PURE__ */ defineGetItemDiff(resource);
export const getToolVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
