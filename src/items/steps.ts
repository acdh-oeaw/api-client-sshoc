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

export const getStep = /* @__PURE__ */ defineGetItem(resource);
export const createStep = /* @__PURE__ */ defineCreateItem(resource);
export const createSubstep = /* @__PURE__ */ defineCreateItem(substepResource);
export const updateStep = /* @__PURE__ */ defineUpdateItem(resource);
export const patchStep = /* @__PURE__ */ definePatchItem(resource);
export const deleteStep = /* @__PURE__ */ defineDeleteItem(resource);
export const revertStepVersion = /* @__PURE__ */ defineRevertItemVersion(resource);
export const getStepVersion = /* @__PURE__ */ defineGetItemVersion(resource);
export const deleteStepVersion = /* @__PURE__ */ defineDeleteItemVersion(resource);
export const getStepHistory = /* @__PURE__ */ defineGetItemHistory(resource);
export const getStepInformationContributors =
	/* @__PURE__ */ defineGetItemInformationContributors(resource);
export const getStepVersionInformationContributors =
	/* @__PURE__ */ defineGetItemVersionInformationContributors(resource);
export const getStepSources = /* @__PURE__ */ defineGetItemSources(resource);
export const getStepMerge = /* @__PURE__ */ defineGetItemMerge(resource);
export const mergeSteps = /* @__PURE__ */ defineMergeItems(resource);
export const getStepDiff = /* @__PURE__ */ defineGetItemDiff(resource);
export const getStepVersionDiff = /* @__PURE__ */ defineGetItemVersionDiff(resource);
