/**
 * Type-level checks of the item endpoints against the upstream openapi spec, see
 * `src/test-utils/spec-drift.ts`. Generated once from the spec, then maintained by hand.
 *
 * Step endpoints use different param names than the spec (`workflowPersistentId`, `persistentId`,
 * `versionId` instead of `persistentId`, `stepPersistentId`, `stepVersionId`), so only bodies and
 * responses are checked. Patch bodies are partial, while the spec requires `label`.
 */

import type { Endpoint } from "../endpoint.ts";
import type { Operations } from "../generated/api.ts";
import type { Conforms, Expect } from "../test-utils/spec-drift.ts";
import type {
	commitDatasetDraft,
	createDataset,
	deleteDataset,
	deleteDatasetVersion,
	getDataset,
	getDatasetDiff,
	getDatasetHistory,
	getDatasetInformationContributors,
	getDatasetMerge,
	getDatasetSources,
	getDatasetVersion,
	getDatasetVersionDiff,
	getDatasetVersionInformationContributors,
	getDatasets,
	mergeDatasets,
	patchDataset,
	revertDataset,
	revertDatasetVersion,
	updateDataset,
} from "./datasets.ts";
import type {
	commitPublicationDraft,
	createPublication,
	deletePublication,
	deletePublicationVersion,
	getPublication,
	getPublicationDiff,
	getPublicationHistory,
	getPublicationInformationContributors,
	getPublicationMerge,
	getPublicationSources,
	getPublicationVersion,
	getPublicationVersionDiff,
	getPublicationVersionInformationContributors,
	getPublications,
	mergePublications,
	patchPublication,
	revertPublication,
	revertPublicationVersion,
	updatePublication,
} from "./publications.ts";
import type {
	createStep,
	createSubstep,
	getStep,
	getStepDiff,
	getStepHistory,
	getStepInformationContributors,
	getStepMerge,
	getStepSources,
	getStepVersion,
	getStepVersionDiff,
	getStepVersionInformationContributors,
	mergeSteps,
	revertStepVersion,
	updateStep,
} from "./steps.ts";
import type {
	commitToolDraft,
	createTool,
	deleteTool,
	deleteToolVersion,
	getTool,
	getToolDiff,
	getToolHistory,
	getToolInformationContributors,
	getToolMerge,
	getToolSources,
	getToolVersion,
	getToolVersionDiff,
	getToolVersionInformationContributors,
	getTools,
	mergeTools,
	patchTool,
	revertTool,
	revertToolVersion,
	updateTool,
} from "./tools.ts";
import type {
	commitTrainingMaterialDraft,
	createTrainingMaterial,
	deleteTrainingMaterial,
	deleteTrainingMaterialVersion,
	getTrainingMaterial,
	getTrainingMaterialDiff,
	getTrainingMaterialHistory,
	getTrainingMaterialInformationContributors,
	getTrainingMaterialMerge,
	getTrainingMaterialSources,
	getTrainingMaterialVersion,
	getTrainingMaterialVersionDiff,
	getTrainingMaterialVersionInformationContributors,
	getTrainingMaterials,
	mergeTrainingMaterials,
	patchTrainingMaterial,
	revertTrainingMaterial,
	revertTrainingMaterialVersion,
	updateTrainingMaterial,
} from "./training-materials.ts";
import type {
	commitWorkflowDraft,
	createWorkflow,
	deleteWorkflow,
	deleteWorkflowVersion,
	getWorkflow,
	getWorkflowDiff,
	getWorkflowHistory,
	getWorkflowInformationContributors,
	getWorkflowMerge,
	getWorkflowSources,
	getWorkflowVersion,
	getWorkflowVersionDiff,
	getWorkflowVersionInformationContributors,
	getWorkflows,
	mergeWorkflows,
	patchWorkflow,
	revertWorkflow,
	revertWorkflowVersion,
	updateWorkflow,
} from "./workflows.ts";

type SpecParams<T> = T extends { parameters: { path?: infer P; query?: infer Q } }
	? (unknown extends P ? {} : P) & (unknown extends Q ? {} : Q)
	: never;
type SpecBody<T> = T extends { requestBody: { "application/json": infer B } } ? B : never;
type SpecData<T> = T extends { responses: { "200": { "application/json": infer D } } } ? D : never;

type ParamsOf<T> = T extends Endpoint<infer P, any, any> ? P : never;
type DataOf<T> = T extends Endpoint<any, infer D, any> ? D : never;

type AnyCategory =
	| "dataset"
	| "publication"
	| "step"
	| "tool-or-service"
	| "training-material"
	| "workflow";

/** Every item type in the spec allows all categories. */
type CategoryDrift<
	TPath extends string,
	TCategory extends AnyCategory,
> = `${TPath}.category = ${Exclude<AnyCategory, TCategory>}`;

type ItemBaseDrift<TPath extends string, TCategory extends AnyCategory> =
	| CategoryDrift<TPath, TCategory>
	/** Not returned by the api. */
	| `${TPath}.contributors[].actor.items`;

type ItemDrift<TPath extends string, TCategory extends AnyCategory> =
	| ItemBaseDrift<TPath, TCategory>
	/** Workflow steps are steps. */
	| (TCategory extends "workflow" ? ItemDrift<`${TPath}.composedOf[]`, "step"> : never);

export type Checks = [
	/** getDatasets (GET /api/datasets) */
	Expect<
		Conforms<SpecParams<Operations["getDatasets"]>, Omit<ParamsOf<typeof getDatasets>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDatasets"]>,
			DataOf<typeof getDatasets>,
			ItemDrift<".datasets[]", "dataset">
		>
	>,
	/** getDataset (GET /api/datasets/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["getDataset_2"]>, Omit<ParamsOf<typeof getDataset>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDataset_2"]>,
			DataOf<typeof getDataset>,
			ItemDrift<"", "dataset">
		>
	>,
	/** createDataset (POST /api/datasets) */
	Expect<
		Conforms<SpecParams<Operations["createDataset"]>, Omit<ParamsOf<typeof createDataset>, "body">>
	>,
	Expect<Conforms<SpecBody<Operations["createDataset"]>, ParamsOf<typeof createDataset>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["createDataset"]>,
			DataOf<typeof createDataset>,
			ItemDrift<"", "dataset">
		>
	>,
	/** updateDataset (PUT /api/datasets/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["updateDataset"]>, Omit<ParamsOf<typeof updateDataset>, "body">>
	>,
	Expect<Conforms<SpecBody<Operations["updateDataset"]>, ParamsOf<typeof updateDataset>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["updateDataset"]>,
			DataOf<typeof updateDataset>,
			ItemDrift<"", "dataset">
		>
	>,
	/** patchDataset (PATCH /api/datasets/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["patchDataset"]>, Omit<ParamsOf<typeof patchDataset>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["patchDataset"]>,
			DataOf<typeof patchDataset>,
			ItemDrift<"", "dataset">
		>
	>,
	/** deleteDataset (DELETE /api/datasets/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["deleteDataset"]>, Omit<ParamsOf<typeof deleteDataset>, "body">>
	>,
	/** commitDatasetDraft (POST /api/datasets/{persistentId}/commit) */
	Expect<
		Conforms<
			SpecParams<Operations["publishDataset"]>,
			Omit<ParamsOf<typeof commitDatasetDraft>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["publishDataset"]>,
			DataOf<typeof commitDatasetDraft>,
			ItemDrift<"", "dataset">
		>
	>,
	/** revertDataset (PUT /api/datasets/{persistentId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertDataset_1"]>,
			Omit<ParamsOf<typeof revertDataset>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertDataset_1"]>,
			DataOf<typeof revertDataset>,
			ItemDrift<"", "dataset">
		>
	>,
	/** revertDatasetVersion (PUT /api/datasets/{persistentId}/versions/{versionId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertDataset"]>,
			Omit<ParamsOf<typeof revertDatasetVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertDataset"]>,
			DataOf<typeof revertDatasetVersion>,
			ItemDrift<"", "dataset">
		>
	>,
	/** getDatasetVersion (GET /api/datasets/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetVersion"]>,
			Omit<ParamsOf<typeof getDatasetVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDatasetVersion"]>,
			DataOf<typeof getDatasetVersion>,
			ItemDrift<"", "dataset">
		>
	>,
	/** deleteDatasetVersion (DELETE /api/datasets/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deleteDatasetVersion"]>,
			Omit<ParamsOf<typeof deleteDatasetVersion>, "body">
		>
	>,
	/** getDatasetHistory (GET /api/datasets/{persistentId}/history) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetHistory"]>,
			Omit<ParamsOf<typeof getDatasetHistory>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDatasetHistory"]>,
			DataOf<typeof getDatasetHistory>,
			CategoryDrift<"[]", "dataset">
		>
	>,
	/** getDatasetInformationContributors (GET /api/datasets/{persistentId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetInformationContributors"]>,
			Omit<ParamsOf<typeof getDatasetInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDatasetInformationContributors"]>,
			DataOf<typeof getDatasetInformationContributors>
		>
	>,
	/** getDatasetVersionInformationContributors (GET /api/datasets/{persistentId}/versions/{versionId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetVersionInformationContributors"]>,
			Omit<ParamsOf<typeof getDatasetVersionInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDatasetVersionInformationContributors"]>,
			DataOf<typeof getDatasetVersionInformationContributors>
		>
	>,
	/** getDatasetSources (GET /api/datasets/{persistentId}/sources) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetSources"]>,
			Omit<ParamsOf<typeof getDatasetSources>, "body">
		>
	>,
	Expect<Conforms<SpecData<Operations["getDatasetSources"]>, DataOf<typeof getDatasetSources>>>,
	/** getDatasetMerge (GET /api/datasets/{persistentId}/merge) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetMerge"]>,
			Omit<ParamsOf<typeof getDatasetMerge>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDatasetMerge"]>,
			DataOf<typeof getDatasetMerge>,
			ItemDrift<"", "dataset">
		>
	>,
	/** mergeDatasets (POST /api/datasets/merge) */
	Expect<
		Conforms<SpecParams<Operations["mergeDataset"]>, Omit<ParamsOf<typeof mergeDatasets>, "body">>
	>,
	Expect<Conforms<SpecBody<Operations["mergeDataset"]>, ParamsOf<typeof mergeDatasets>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["mergeDataset"]>,
			DataOf<typeof mergeDatasets>,
			ItemDrift<"", "dataset">
		>
	>,
	/** getDatasetDiff (GET /api/datasets/{persistentId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getDatasetAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getDatasetDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getDatasetAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getDatasetDiff>["item"],
			ItemBaseDrift<"", "dataset">
		>
	>,
	/** getDatasetVersionDiff (GET /api/datasets/{persistentId}/versions/{versionId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getVersionedDatasetAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getDatasetVersionDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getVersionedDatasetAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getDatasetVersionDiff>["item"],
			ItemBaseDrift<"", "dataset">
		>
	>,
	/** getPublications (GET /api/publications) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublications"]>,
			Omit<ParamsOf<typeof getPublications>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getPublications"]>,
			DataOf<typeof getPublications>,
			ItemDrift<".publications[]", "publication">
		>
	>,
	/** getPublication (GET /api/publications/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["getDataset_1"]>, Omit<ParamsOf<typeof getPublication>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getDataset_1"]>,
			DataOf<typeof getPublication>,
			ItemDrift<"", "publication">
		>
	>,
	/** createPublication (POST /api/publications) */
	Expect<
		Conforms<
			SpecParams<Operations["createPublication"]>,
			Omit<ParamsOf<typeof createPublication>, "body">
		>
	>,
	Expect<
		Conforms<SpecBody<Operations["createPublication"]>, ParamsOf<typeof createPublication>["body"]>
	>,
	Expect<
		Conforms<
			SpecData<Operations["createPublication"]>,
			DataOf<typeof createPublication>,
			ItemDrift<"", "publication">
		>
	>,
	/** updatePublication (PUT /api/publications/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["updatePublication"]>,
			Omit<ParamsOf<typeof updatePublication>, "body">
		>
	>,
	Expect<
		Conforms<SpecBody<Operations["updatePublication"]>, ParamsOf<typeof updatePublication>["body"]>
	>,
	Expect<
		Conforms<
			SpecData<Operations["updatePublication"]>,
			DataOf<typeof updatePublication>,
			ItemDrift<"", "publication">
		>
	>,
	/** patchPublication (PATCH /api/publications/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["patchPublication"]>,
			Omit<ParamsOf<typeof patchPublication>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["patchPublication"]>,
			DataOf<typeof patchPublication>,
			ItemDrift<"", "publication">
		>
	>,
	/** deletePublication (DELETE /api/publications/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deletePublication"]>,
			Omit<ParamsOf<typeof deletePublication>, "body">
		>
	>,
	/** commitPublicationDraft (POST /api/publications/{persistentId}/commit) */
	Expect<
		Conforms<
			SpecParams<Operations["publishPublication"]>,
			Omit<ParamsOf<typeof commitPublicationDraft>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["publishPublication"]>,
			DataOf<typeof commitPublicationDraft>,
			ItemDrift<"", "publication">
		>
	>,
	/** revertPublication (PUT /api/publications/{persistentId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertPublication_1"]>,
			Omit<ParamsOf<typeof revertPublication>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertPublication_1"]>,
			DataOf<typeof revertPublication>,
			ItemDrift<"", "publication">
		>
	>,
	/** revertPublicationVersion (PUT /api/publications/{persistentId}/versions/{versionId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertPublication"]>,
			Omit<ParamsOf<typeof revertPublicationVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertPublication"]>,
			DataOf<typeof revertPublicationVersion>,
			ItemDrift<"", "publication">
		>
	>,
	/** getPublicationVersion (GET /api/publications/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationVersion"]>,
			Omit<ParamsOf<typeof getPublicationVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getPublicationVersion"]>,
			DataOf<typeof getPublicationVersion>,
			ItemDrift<"", "publication">
		>
	>,
	/** deletePublicationVersion (DELETE /api/publications/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deletePublicationVersion"]>,
			Omit<ParamsOf<typeof deletePublicationVersion>, "body">
		>
	>,
	/** getPublicationHistory (GET /api/publications/{persistentId}/history) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationHistory"]>,
			Omit<ParamsOf<typeof getPublicationHistory>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getPublicationHistory"]>,
			DataOf<typeof getPublicationHistory>,
			CategoryDrift<"[]", "publication">
		>
	>,
	/** getPublicationInformationContributors (GET /api/publications/{persistentId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationInformationContributors"]>,
			Omit<ParamsOf<typeof getPublicationInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getPublicationInformationContributors"]>,
			DataOf<typeof getPublicationInformationContributors>
		>
	>,
	/** getPublicationVersionInformationContributors (GET /api/publications/{persistentId}/versions/{versionId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationVersionInformationContributors"]>,
			Omit<ParamsOf<typeof getPublicationVersionInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getPublicationVersionInformationContributors"]>,
			DataOf<typeof getPublicationVersionInformationContributors>
		>
	>,
	/** getPublicationSources (GET /api/publications/{persistentId}/sources) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationSources"]>,
			Omit<ParamsOf<typeof getPublicationSources>, "body">
		>
	>,
	Expect<
		Conforms<SpecData<Operations["getPublicationSources"]>, DataOf<typeof getPublicationSources>>
	>,
	/** getPublicationMerge (GET /api/publications/{persistentId}/merge) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationMerge"]>,
			Omit<ParamsOf<typeof getPublicationMerge>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getPublicationMerge"]>,
			DataOf<typeof getPublicationMerge>,
			ItemDrift<"", "publication">
		>
	>,
	/** mergePublications (POST /api/publications/merge) */
	Expect<
		Conforms<
			SpecParams<Operations["mergePublication"]>,
			Omit<ParamsOf<typeof mergePublications>, "body">
		>
	>,
	Expect<
		Conforms<SpecBody<Operations["mergePublication"]>, ParamsOf<typeof mergePublications>["body"]>
	>,
	Expect<
		Conforms<
			SpecData<Operations["mergePublication"]>,
			DataOf<typeof mergePublications>,
			ItemDrift<"", "publication">
		>
	>,
	/** getPublicationDiff (GET /api/publications/{persistentId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getPublicationAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getPublicationDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getPublicationAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getPublicationDiff>["item"],
			ItemBaseDrift<"", "publication">
		>
	>,
	/** getPublicationVersionDiff (GET /api/publications/{persistentId}/versions/{versionId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getVersionedPublicationAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getPublicationVersionDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getVersionedPublicationAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getPublicationVersionDiff>["item"],
			ItemBaseDrift<"", "publication">
		>
	>,
	/** getTools (GET /api/tools-services) */
	Expect<Conforms<SpecParams<Operations["getTools"]>, Omit<ParamsOf<typeof getTools>, "body">>>,
	Expect<
		Conforms<
			SpecData<Operations["getTools"]>,
			DataOf<typeof getTools>,
			ItemDrift<".tools[]", "tool-or-service">
		>
	>,
	/** getTool (GET /api/tools-services/{persistentId}) */
	Expect<Conforms<SpecParams<Operations["getDataset"]>, Omit<ParamsOf<typeof getTool>, "body">>>,
	Expect<
		Conforms<
			SpecData<Operations["getDataset"]>,
			DataOf<typeof getTool>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** createTool (POST /api/tools-services) */
	Expect<Conforms<SpecParams<Operations["createTool"]>, Omit<ParamsOf<typeof createTool>, "body">>>,
	Expect<Conforms<SpecBody<Operations["createTool"]>, ParamsOf<typeof createTool>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["createTool"]>,
			DataOf<typeof createTool>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** updateTool (PUT /api/tools-services/{persistentId}) */
	Expect<Conforms<SpecParams<Operations["updateTool"]>, Omit<ParamsOf<typeof updateTool>, "body">>>,
	Expect<Conforms<SpecBody<Operations["updateTool"]>, ParamsOf<typeof updateTool>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["updateTool"]>,
			DataOf<typeof updateTool>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** patchTool (PATCH /api/tools-services/{persistentId}) */
	Expect<Conforms<SpecParams<Operations["patchTool"]>, Omit<ParamsOf<typeof patchTool>, "body">>>,
	Expect<
		Conforms<
			SpecData<Operations["patchTool"]>,
			DataOf<typeof patchTool>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** deleteTool (DELETE /api/tools-services/{persistentId}) */
	Expect<Conforms<SpecParams<Operations["deleteTool"]>, Omit<ParamsOf<typeof deleteTool>, "body">>>,
	/** commitToolDraft (POST /api/tools-services/{persistentId}/commit) */
	Expect<
		Conforms<SpecParams<Operations["publishTool"]>, Omit<ParamsOf<typeof commitToolDraft>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["publishTool"]>,
			DataOf<typeof commitToolDraft>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** revertTool (PUT /api/tools-services/{persistentId}/revert) */
	Expect<
		Conforms<SpecParams<Operations["revertTool_1"]>, Omit<ParamsOf<typeof revertTool>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertTool_1"]>,
			DataOf<typeof revertTool>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** revertToolVersion (PUT /api/tools-services/{persistentId}/versions/{versionId}/revert) */
	Expect<
		Conforms<SpecParams<Operations["revertTool"]>, Omit<ParamsOf<typeof revertToolVersion>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertTool"]>,
			DataOf<typeof revertToolVersion>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** getToolVersion (GET /api/tools-services/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["getToolVersion"]>,
			Omit<ParamsOf<typeof getToolVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getToolVersion"]>,
			DataOf<typeof getToolVersion>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** deleteToolVersion (DELETE /api/tools-services/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deleteToolVersion"]>,
			Omit<ParamsOf<typeof deleteToolVersion>, "body">
		>
	>,
	/** getToolHistory (GET /api/tools-services/{persistentId}/history) */
	Expect<
		Conforms<
			SpecParams<Operations["getToolHistory"]>,
			Omit<ParamsOf<typeof getToolHistory>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getToolHistory"]>,
			DataOf<typeof getToolHistory>,
			CategoryDrift<"[]", "tool-or-service">
		>
	>,
	/** getToolInformationContributors (GET /api/tools-services/{persistentId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getToolInformationContributors"]>,
			Omit<ParamsOf<typeof getToolInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getToolInformationContributors"]>,
			DataOf<typeof getToolInformationContributors>
		>
	>,
	/** getToolVersionInformationContributors (GET /api/tools-services/{persistentId}/versions/{versionId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getToolVersionInformationContributors"]>,
			Omit<ParamsOf<typeof getToolVersionInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getToolVersionInformationContributors"]>,
			DataOf<typeof getToolVersionInformationContributors>
		>
	>,
	/** getToolSources (GET /api/tools-services/{persistentId}/sources) */
	Expect<
		Conforms<
			SpecParams<Operations["getToolSources"]>,
			Omit<ParamsOf<typeof getToolSources>, "body">
		>
	>,
	Expect<Conforms<SpecData<Operations["getToolSources"]>, DataOf<typeof getToolSources>>>,
	/** getToolMerge (GET /api/tools-services/{persistentId}/merge) */
	Expect<
		Conforms<SpecParams<Operations["getToolMerge"]>, Omit<ParamsOf<typeof getToolMerge>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getToolMerge"]>,
			DataOf<typeof getToolMerge>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** mergeTools (POST /api/tools-services/merge) */
	Expect<Conforms<SpecParams<Operations["mergeTool"]>, Omit<ParamsOf<typeof mergeTools>, "body">>>,
	Expect<Conforms<SpecBody<Operations["mergeTool"]>, ParamsOf<typeof mergeTools>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["mergeTool"]>,
			DataOf<typeof mergeTools>,
			ItemDrift<"", "tool-or-service">
		>
	>,
	/** getToolDiff (GET /api/tools-services/{persistentId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getToolAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getToolDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getToolAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getToolDiff>["item"],
			ItemBaseDrift<"", "tool-or-service">
		>
	>,
	/** getToolVersionDiff (GET /api/tools-services/{persistentId}/versions/{versionId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getVersionedToolAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getToolVersionDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getVersionedToolAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getToolVersionDiff>["item"],
			ItemBaseDrift<"", "tool-or-service">
		>
	>,
	/** getTrainingMaterials (GET /api/training-materials) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterials"]>,
			Omit<ParamsOf<typeof getTrainingMaterials>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterials"]>,
			DataOf<typeof getTrainingMaterials>,
			ItemDrift<".trainingMaterials[]", "training-material">
		>
	>,
	/** getTrainingMaterial (GET /api/training-materials/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterial"]>,
			Omit<ParamsOf<typeof getTrainingMaterial>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterial"]>,
			DataOf<typeof getTrainingMaterial>,
			ItemDrift<"", "training-material">
		>
	>,
	/** createTrainingMaterial (POST /api/training-materials) */
	Expect<
		Conforms<
			SpecParams<Operations["createTrainingMaterial"]>,
			Omit<ParamsOf<typeof createTrainingMaterial>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecBody<Operations["createTrainingMaterial"]>,
			ParamsOf<typeof createTrainingMaterial>["body"]
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["createTrainingMaterial"]>,
			DataOf<typeof createTrainingMaterial>,
			ItemDrift<"", "training-material">
		>
	>,
	/** updateTrainingMaterial (PUT /api/training-materials/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["updateTrainingMaterial"]>,
			Omit<ParamsOf<typeof updateTrainingMaterial>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecBody<Operations["updateTrainingMaterial"]>,
			ParamsOf<typeof updateTrainingMaterial>["body"]
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["updateTrainingMaterial"]>,
			DataOf<typeof updateTrainingMaterial>,
			ItemDrift<"", "training-material">
		>
	>,
	/** patchTrainingMaterial (PATCH /api/training-materials/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["patchTrainingMaterial"]>,
			Omit<ParamsOf<typeof patchTrainingMaterial>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["patchTrainingMaterial"]>,
			DataOf<typeof patchTrainingMaterial>,
			ItemDrift<"", "training-material">
		>
	>,
	/** deleteTrainingMaterial (DELETE /api/training-materials/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deleteTrainingMaterial"]>,
			Omit<ParamsOf<typeof deleteTrainingMaterial>, "body">
		>
	>,
	/** commitTrainingMaterialDraft (POST /api/training-materials/{persistentId}/commit) */
	Expect<
		Conforms<
			SpecParams<Operations["publishTrainingMaterial"]>,
			Omit<ParamsOf<typeof commitTrainingMaterialDraft>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["publishTrainingMaterial"]>,
			DataOf<typeof commitTrainingMaterialDraft>,
			ItemDrift<"", "training-material">
		>
	>,
	/** revertTrainingMaterial (PUT /api/training-materials/{persistentId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertTrainingMaterial_1"]>,
			Omit<ParamsOf<typeof revertTrainingMaterial>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertTrainingMaterial_1"]>,
			DataOf<typeof revertTrainingMaterial>,
			ItemDrift<"", "training-material">
		>
	>,
	/** revertTrainingMaterialVersion (PUT /api/training-materials/{persistentId}/versions/{versionId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertTrainingMaterial"]>,
			Omit<ParamsOf<typeof revertTrainingMaterialVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertTrainingMaterial"]>,
			DataOf<typeof revertTrainingMaterialVersion>,
			ItemDrift<"", "training-material">
		>
	>,
	/** getTrainingMaterialVersion (GET /api/training-materials/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialVersion"]>,
			Omit<ParamsOf<typeof getTrainingMaterialVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialVersion"]>,
			DataOf<typeof getTrainingMaterialVersion>,
			ItemDrift<"", "training-material">
		>
	>,
	/** deleteTrainingMaterialVersion (DELETE /api/training-materials/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deleteTrainingMaterialVersion"]>,
			Omit<ParamsOf<typeof deleteTrainingMaterialVersion>, "body">
		>
	>,
	/** getTrainingMaterialHistory (GET /api/training-materials/{persistentId}/history) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialHistory"]>,
			Omit<ParamsOf<typeof getTrainingMaterialHistory>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialHistory"]>,
			DataOf<typeof getTrainingMaterialHistory>,
			CategoryDrift<"[]", "training-material">
		>
	>,
	/** getTrainingMaterialInformationContributors (GET /api/training-materials/{persistentId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialInformationContributors"]>,
			Omit<ParamsOf<typeof getTrainingMaterialInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialInformationContributors"]>,
			DataOf<typeof getTrainingMaterialInformationContributors>
		>
	>,
	/** getTrainingMaterialVersionInformationContributors (GET /api/training-materials/{persistentId}/versions/{versionId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialVersionInformationContributors"]>,
			Omit<ParamsOf<typeof getTrainingMaterialVersionInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialVersionInformationContributors"]>,
			DataOf<typeof getTrainingMaterialVersionInformationContributors>
		>
	>,
	/** getTrainingMaterialSources (GET /api/training-materials/{persistentId}/sources) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialSources"]>,
			Omit<ParamsOf<typeof getTrainingMaterialSources>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialSources"]>,
			DataOf<typeof getTrainingMaterialSources>
		>
	>,
	/** getTrainingMaterialMerge (GET /api/training-materials/{persistentId}/merge) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialMerge"]>,
			Omit<ParamsOf<typeof getTrainingMaterialMerge>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialMerge"]>,
			DataOf<typeof getTrainingMaterialMerge>,
			ItemDrift<"", "training-material">
		>
	>,
	/** mergeTrainingMaterials (POST /api/training-materials/merge) */
	Expect<
		Conforms<
			SpecParams<Operations["mergeTrainingMaterial"]>,
			Omit<ParamsOf<typeof mergeTrainingMaterials>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecBody<Operations["mergeTrainingMaterial"]>,
			ParamsOf<typeof mergeTrainingMaterials>["body"]
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["mergeTrainingMaterial"]>,
			DataOf<typeof mergeTrainingMaterials>,
			ItemDrift<"", "training-material">
		>
	>,
	/** getTrainingMaterialDiff (GET /api/training-materials/{persistentId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getTrainingMaterialAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getTrainingMaterialDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getTrainingMaterialAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getTrainingMaterialDiff>["item"],
			ItemBaseDrift<"", "training-material">
		>
	>,
	/** getTrainingMaterialVersionDiff (GET /api/training-materials/{persistentId}/versions/{versionId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getVersionedTrainingMaterialAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getTrainingMaterialVersionDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getVersionedTrainingMaterialAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getTrainingMaterialVersionDiff>["item"],
			ItemBaseDrift<"", "training-material">
		>
	>,
	/** getWorkflows (GET /api/workflows) */
	Expect<
		Conforms<SpecParams<Operations["getWorkflows"]>, Omit<ParamsOf<typeof getWorkflows>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflows"]>,
			DataOf<typeof getWorkflows>,
			ItemDrift<".workflows[]", "workflow">
		>
	>,
	/** getWorkflow (GET /api/workflows/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["getWorkflow"]>, Omit<ParamsOf<typeof getWorkflow>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflow"]>,
			DataOf<typeof getWorkflow>,
			ItemDrift<"", "workflow">
		>
	>,
	/** createWorkflow (POST /api/workflows) */
	Expect<
		Conforms<
			SpecParams<Operations["createWorkflow"]>,
			Omit<ParamsOf<typeof createWorkflow>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Operations["createWorkflow"]>, ParamsOf<typeof createWorkflow>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["createWorkflow"]>,
			DataOf<typeof createWorkflow>,
			ItemDrift<"", "workflow">
		>
	>,
	/** updateWorkflow (PUT /api/workflows/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["updateWorkflow"]>,
			Omit<ParamsOf<typeof updateWorkflow>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Operations["updateWorkflow"]>, ParamsOf<typeof updateWorkflow>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["updateWorkflow"]>,
			DataOf<typeof updateWorkflow>,
			ItemDrift<"", "workflow">
		>
	>,
	/** patchWorkflow (PATCH /api/workflows/{persistentId}) */
	Expect<
		Conforms<SpecParams<Operations["patchWorkflow"]>, Omit<ParamsOf<typeof patchWorkflow>, "body">>
	>,
	Expect<
		Conforms<
			SpecData<Operations["patchWorkflow"]>,
			DataOf<typeof patchWorkflow>,
			ItemDrift<"", "workflow">
		>
	>,
	/** deleteWorkflow (DELETE /api/workflows/{persistentId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deleteWorkflow"]>,
			Omit<ParamsOf<typeof deleteWorkflow>, "body">
		>
	>,
	/** commitWorkflowDraft (POST /api/workflows/{persistentId}/commit) */
	Expect<
		Conforms<
			SpecParams<Operations["publishWorkflow"]>,
			Omit<ParamsOf<typeof commitWorkflowDraft>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["publishWorkflow"]>,
			DataOf<typeof commitWorkflowDraft>,
			ItemDrift<"", "workflow">
		>
	>,
	/** revertWorkflow (PUT /api/workflows/{persistentId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertWorkflow_1"]>,
			Omit<ParamsOf<typeof revertWorkflow>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertWorkflow_1"]>,
			DataOf<typeof revertWorkflow>,
			ItemDrift<"", "workflow">
		>
	>,
	/** revertWorkflowVersion (PUT /api/workflows/{persistentId}/versions/{versionId}/revert) */
	Expect<
		Conforms<
			SpecParams<Operations["revertWorkflow"]>,
			Omit<ParamsOf<typeof revertWorkflowVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["revertWorkflow"]>,
			DataOf<typeof revertWorkflowVersion>,
			ItemDrift<"", "workflow">
		>
	>,
	/** getWorkflowVersion (GET /api/workflows/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowVersion"]>,
			Omit<ParamsOf<typeof getWorkflowVersion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflowVersion"]>,
			DataOf<typeof getWorkflowVersion>,
			ItemDrift<"", "workflow">
		>
	>,
	/** deleteWorkflowVersion (DELETE /api/workflows/{persistentId}/versions/{versionId}) */
	Expect<
		Conforms<
			SpecParams<Operations["deleteWorkflowVersion"]>,
			Omit<ParamsOf<typeof deleteWorkflowVersion>, "body">
		>
	>,
	/** getWorkflowHistory (GET /api/workflows/{persistentId}/history) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowHistory"]>,
			Omit<ParamsOf<typeof getWorkflowHistory>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflowHistory"]>,
			DataOf<typeof getWorkflowHistory>,
			CategoryDrift<"[]", "workflow">
		>
	>,
	/** getWorkflowInformationContributors (GET /api/workflows/{persistentId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowInformationContributors"]>,
			Omit<ParamsOf<typeof getWorkflowInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflowInformationContributors"]>,
			DataOf<typeof getWorkflowInformationContributors>
		>
	>,
	/** getWorkflowVersionInformationContributors (GET /api/workflows/{persistentId}/versions/{versionId}/information-contributors) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowVersionInformationContributors"]>,
			Omit<ParamsOf<typeof getWorkflowVersionInformationContributors>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflowVersionInformationContributors"]>,
			DataOf<typeof getWorkflowVersionInformationContributors>
		>
	>,
	/** getWorkflowSources (GET /api/workflows/{persistentId}/sources) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowSources"]>,
			Omit<ParamsOf<typeof getWorkflowSources>, "body">
		>
	>,
	Expect<Conforms<SpecData<Operations["getWorkflowSources"]>, DataOf<typeof getWorkflowSources>>>,
	/** getWorkflowMerge (GET /api/workflows/{persistentId}/merge) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowMerge"]>,
			Omit<ParamsOf<typeof getWorkflowMerge>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecData<Operations["getWorkflowMerge"]>,
			DataOf<typeof getWorkflowMerge>,
			ItemDrift<"", "workflow">
		>
	>,
	/** mergeWorkflows (POST /api/workflows/merge) */
	Expect<
		Conforms<SpecParams<Operations["mergeWorkflow"]>, Omit<ParamsOf<typeof mergeWorkflows>, "body">>
	>,
	Expect<Conforms<SpecBody<Operations["mergeWorkflow"]>, ParamsOf<typeof mergeWorkflows>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["mergeWorkflow"]>,
			DataOf<typeof mergeWorkflows>,
			ItemDrift<"", "workflow">
		>
	>,
	/** getWorkflowDiff (GET /api/workflows/{persistentId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getWorkflowAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getWorkflowDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getWorkflowAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getWorkflowDiff>["item"],
			ItemBaseDrift<"", "workflow">
		>
	>,
	/** getWorkflowVersionDiff (GET /api/workflows/{persistentId}/versions/{versionId}/diff) */
	Expect<
		Conforms<
			SpecParams<Operations["getVersionedWorkflowAndVersionedItemDifferences"]>,
			Omit<ParamsOf<typeof getWorkflowVersionDiff>, "body">
		>
	>,
	/** Only `item`, which the spec types as generic item, without category-specific fields. */
	Expect<
		Conforms<
			SpecData<Operations["getVersionedWorkflowAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getWorkflowVersionDiff>["item"],
			ItemBaseDrift<"", "workflow">
		>
	>,
	/** getStep (/api/workflows/{persistentId}/steps/{stepPersistentId}) */
	Expect<Conforms<SpecData<Operations["getStep"]>, DataOf<typeof getStep>, ItemDrift<"", "step">>>,
	/** createStep (/api/workflows/{persistentId}/steps) */
	Expect<Conforms<SpecBody<Operations["createStep"]>, ParamsOf<typeof createStep>["body"]>>,
	Expect<
		Conforms<SpecData<Operations["createStep"]>, DataOf<typeof createStep>, ItemDrift<"", "step">>
	>,
	/** createSubstep (/api/workflows/{persistentId}/steps/{stepPersistentId}/steps) */
	Expect<Conforms<SpecBody<Operations["createSubstep"]>, ParamsOf<typeof createSubstep>["body"]>>,
	Expect<
		Conforms<
			SpecData<Operations["createSubstep"]>,
			DataOf<typeof createSubstep>,
			ItemDrift<"", "step">
		>
	>,
	/** updateStep (/api/workflows/{persistentId}/steps/{stepPersistentId}) */
	Expect<Conforms<SpecBody<Operations["updateStep"]>, ParamsOf<typeof updateStep>["body"]>>,
	Expect<
		Conforms<SpecData<Operations["updateStep"]>, DataOf<typeof updateStep>, ItemDrift<"", "step">>
	>,
	/** revertStepVersion (/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}/revert) */
	Expect<
		Conforms<
			SpecData<Operations["revertStep"]>,
			DataOf<typeof revertStepVersion>,
			ItemDrift<"", "step">
		>
	>,
	/** getStepVersion (/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}) */
	Expect<
		Conforms<
			SpecData<Operations["getStepVersion"]>,
			DataOf<typeof getStepVersion>,
			ItemDrift<"", "step">
		>
	>,
	/** getStepHistory (/api/workflows/{persistentId}/steps/{stepPersistentId}/history) */
	Expect<
		Conforms<
			SpecData<Operations["getStepHistory"]>,
			DataOf<typeof getStepHistory>,
			CategoryDrift<"[]", "step">
		>
	>,
	/** getStepInformationContributors (/api/workflows/{persistentId}/steps/{stepPersistentId}/information-contributors) */
	Expect<
		Conforms<
			SpecData<Operations["getStepInformationContributors"]>,
			DataOf<typeof getStepInformationContributors>
		>
	>,
	/** getStepVersionInformationContributors (/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}/information-contributors) */
	Expect<
		Conforms<
			SpecData<Operations["getStepVersionInformationContributors"]>,
			DataOf<typeof getStepVersionInformationContributors>
		>
	>,
	/** getStepSources (/api/workflows/{persistentId}/steps/{stepPersistentId}/sources) */
	Expect<Conforms<SpecData<Operations["getStepSources"]>, DataOf<typeof getStepSources>>>,
	/** getStepMerge (/api/workflows/{persistentId}/steps/{stepPersistentId}/merge) */
	Expect<
		Conforms<
			SpecData<Operations["getStepMerge"]>,
			DataOf<typeof getStepMerge>,
			ItemDrift<"", "step">
		>
	>,
	/** mergeSteps (/api/workflows/{persistentId}/steps/merge) */
	Expect<Conforms<SpecBody<Operations["mergeStep"]>, ParamsOf<typeof mergeSteps>["body"]>>,
	Expect<
		Conforms<SpecData<Operations["mergeStep"]>, DataOf<typeof mergeSteps>, ItemDrift<"", "step">>
	>,
	/** getStepDiff (/api/workflows/{persistentId}/steps/{stepPersistentId}/diff) */
	Expect<
		Conforms<
			SpecData<Operations["getStepAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getStepDiff>["item"],
			ItemBaseDrift<"", "step">
		>
	>,
	/** getStepVersionDiff (/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{versionId}/diff) */
	Expect<
		Conforms<
			SpecData<Operations["getVersionedStepAndVersionedItemDifferences"]>["item"],
			DataOf<typeof getStepVersionDiff>["item"],
			ItemBaseDrift<"", "step">
		>
	>,
];
