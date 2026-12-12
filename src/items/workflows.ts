/** Workflows at "/api/workflows", see `./item-endpoints.ts` for permissions and the review flow. */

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

export const getWorkflows = /* @__PURE__ */ defineGetItems(resource, "workflows");
export const getWorkflow = /* @__PURE__ */ defineGetItem(resource);
export const createWorkflow = /* @__PURE__ */ defineCreateItem(resource);
export const updateWorkflow = /* @__PURE__ */ defineUpdateItem(resource);
export const patchWorkflow = /* @__PURE__ */ definePatchItem(resource);
export const deleteWorkflow = /* @__PURE__ */ defineDeleteItem(resource);
export const commitWorkflowDraft = /* @__PURE__ */ defineCommitItemDraft(resource);
export const revertWorkflow = /* @__PURE__ */ defineRevertItem(resource);
export const revertWorkflowVersion = /* @__PURE__ */ defineRevertItemVersion(resource);
export const getWorkflowVersion = /* @__PURE__ */ defineGetItemVersion(resource);
export const deleteWorkflowVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);
export const getWorkflowHistory = /* @__PURE__ */ defineGetItemHistory(resource);
export const getWorkflowInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);
export const getWorkflowVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);
export const getWorkflowSources = /* @__PURE__ */ defineGetItemSources(resource);
export const getWorkflowMerge = /* @__PURE__ */ defineGetItemMerge(resource);
export const mergeWorkflows = /* @__PURE__ */ defineMergeItems(resource);
export const getWorkflowDiff = /* @__PURE__ */ defineGetItemDiff(resource);
export const getWorkflowVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
