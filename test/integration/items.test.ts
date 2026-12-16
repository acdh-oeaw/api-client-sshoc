/**
 * Read endpoints of all item categories, and workflow steps as contributor. Only uses drafts,
 * which contributors can delete, so these tests leave nothing behind.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	createDataset,
	createStep,
	createSubstep,
	createWorkflow,
	deleteDataset,
	deleteWorkflow,
	getDataset,
	getDatasetDiff,
	getDatasetHistory,
	getDatasetInformationContributors,
	getDatasets,
	getDatasetSources,
	getDatasetVersion,
	getDatasetVersionDiff,
	getPublication,
	getPublications,
	getSources,
	getStep,
	getTrainingMaterial,
	getTrainingMaterials,
	getWorkflow,
	getWorkflows,
	updateStep,
	uploadMedia,
	type Config,
	type DatasetInput,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	getStatus,
	labelPrefix,
	login,
	moderatorCredentials,
} from "./helpers.ts";

describe("items, public", () => {
	it("lists and reads items of each category", async () => {
		const { data: publications } = await getPublications(anonymous, { perpage: 2 });
		assert.ok(publications.publications.length > 0);
		const publication = publications.publications[0]!;
		assert.equal(publication.category, "publication");
		const { data } = await getPublication(anonymous, { persistentId: publication.persistentId });
		assert.equal(data.persistentId, publication.persistentId);

		const { data: materials } = await getTrainingMaterials(anonymous, { perpage: 2 });
		assert.ok(materials.trainingMaterials.length > 0);
		const material = materials.trainingMaterials[0]!;
		assert.equal(material.category, "training-material");
		const { data: m } = await getTrainingMaterial(anonymous, {
			persistentId: material.persistentId,
		});
		assert.equal(m.category, "training-material");
	});

	it("reads versions, history, contributors, sources and diffs", async () => {
		const { data: list } = await getDatasets(anonymous, { perpage: 2 });
		assert.equal(list.datasets.length, 2);
		const [dataset, other] = list.datasets as [
			(typeof list.datasets)[0],
			(typeof list.datasets)[0],
		];
		const { persistentId } = dataset;

		const { data: history } = await getDatasetHistory(anonymous, { persistentId });
		assert.ok(history.length > 0);
		for (const entry of history) {
			assert.equal(entry.category, "dataset");
			assert.equal(entry.persistentId, persistentId);
		}

		const { data: version } = await getDatasetVersion(anonymous, {
			persistentId,
			versionId: history[0]!.id,
		});
		assert.equal(version.id, history[0]!.id);

		const { data: contributors } = await getDatasetInformationContributors(anonymous, {
			persistentId,
		});
		assert.ok(contributors.length > 0);
		assert.equal(typeof contributors[0]!.username, "string");

		const { data: sources } = await getDatasetSources(anonymous, { persistentId });
		assert.ok(Array.isArray(sources));

		const { data: same } = await getDatasetDiff(anonymous, { persistentId, with: persistentId });
		assert.equal(same.equal, true);
		assert.equal(same.item.persistentId, persistentId);
		for (const field of ["description", "label"]) {
			assert.ok(!(field in same.other), `unchanged ${field} is missing`);
		}

		const { data: diff } = await getDatasetDiff(anonymous, {
			persistentId,
			with: other.persistentId,
		});
		assert.equal(diff.equal, false);
		assert.equal(diff.other.persistentId, other.persistentId);
	});

	it("requires authentication to read unapproved versions", async () => {
		const { data: list } = await getDatasets(anonymous, { perpage: 1 });
		const persistentId = list.datasets[0]!.persistentId;

		assert.equal(await getStatus(getDataset(anonymous, { persistentId, approved: false })), 403);
	});

	it("reads workflows with steps", async () => {
		const { data: list } = await getWorkflows(anonymous, { perpage: 3 });
		const workflow = list.workflows.find((workflow) => workflow.composedOf.length > 0);
		assert.ok(workflow, "a workflow with steps");
		const step = workflow.composedOf[0]!;
		assert.equal(step.category, "step");

		const { data } = await getStep(anonymous, {
			workflowPersistentId: workflow.persistentId,
			persistentId: step.persistentId,
		});
		assert.equal(data.persistentId, step.persistentId);
	});
});

/** Only moderators can compare drafts. */
describe("diffs of drafts as moderator", { skip: moderatorCredentials == null }, () => {
	let moderator: Config;
	const drafts = new Set<string>();

	before(async () => {
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		for (const persistentId of drafts) {
			await getStatus(deleteDataset(moderator, { persistentId, draft: true }));
		}
	});

	async function createDraft(body: DatasetInput) {
		const { data } = await createDataset(moderator, { body, draft: true });
		drafts.add(data.persistentId);
		return data;
	}

	it("marks unchanged fields", async () => {
		/** 1x1 transparent png. */
		const png = Uint8Array.from(
			atob(
				"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
			),
			(char) => char.charCodeAt(0),
		);
		const { data: media } = await uploadMedia(moderator, {
			file: new Blob([png], { type: "image/png" }),
			filename: "api-client-sshoc-test.png",
		});
		const { data: sources } = await getSources(anonymous, { perpage: 1 });

		const body: DatasetInput = {
			label: `${labelPrefix} diff`,
			description: "Created by the api-client-sshoc integration tests, will be deleted.",
			accessibleAt: ["https://example.org/dataset"],
			dateCreated: "2020-01-02T03:04:05Z",
			version: "1.0",
		};
		const full: DatasetInput = {
			...body,
			dateLastUpdated: "2021-01-02T03:04:05Z",
			source: { id: sources.sources[0]!.id },
			sourceItemId: "api-client-sshoc-test",
			thumbnail: { info: { mediaId: media.mediaId } },
		};
		const item = await createDraft(full);
		const copy = await createDraft(full);
		const reduced = await createDraft(body);

		const { data: same } = await getDatasetVersionDiff(moderator, {
			persistentId: item.persistentId,
			versionId: item.id,
			with: copy.persistentId,
			otherVersionId: copy.id,
		});
		assert.equal(same.equal, true);
		assert.ok(same.item.source != null);
		assert.ok(same.item.thumbnail != null);
		for (const field of ["description", "label", "source", "thumbnail"]) {
			assert.ok(!(field in same.other), `unchanged ${field} is missing`);
		}
		assert.equal(same.other.version, "unaltered");
		assert.equal(same.other.sourceItemId, "unaltered");
		assert.deepEqual(same.other.accessibleAt, [null]);
		assert.equal(same.other.dateCreated, "0001-01-01T00:00:00Z");
		assert.equal(same.other.dateLastUpdated, "0001-01-01T00:00:00Z");
		assert.equal(same.other.lastInfoUpdate, copy.lastInfoUpdate);

		const { data: removed } = await getDatasetVersionDiff(moderator, {
			persistentId: item.persistentId,
			versionId: item.id,
			with: reduced.persistentId,
			otherVersionId: reduced.id,
		});
		assert.equal(removed.equal, false);
		for (const field of ["source", "sourceItemId", "thumbnail", "dateLastUpdated"]) {
			assert.ok(!(field in removed.other), `removed ${field} is missing`);
		}
	});
});

describe("workflows, drafts as contributor", () => {
	let contributor: Config;
	const drafts = new Set<string>();

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
	});

	after(async () => {
		for (const persistentId of drafts) {
			await getStatus(deleteWorkflow(contributor, { persistentId, draft: true }));
		}
	});

	it("creates a draft workflow with steps and substeps", async () => {
		const description = "Created by the api-client-sshoc integration tests, will be deleted.";
		const { data: workflow } = await createWorkflow(contributor, {
			body: { label: `${labelPrefix} workflow`, description },
			draft: true,
		});
		drafts.add(workflow.persistentId);
		assert.equal(workflow.category, "workflow");
		assert.deepEqual(workflow.composedOf, []);

		const workflowPersistentId = workflow.persistentId;
		const { data: first } = await createStep(contributor, {
			workflowPersistentId,
			body: { label: `${labelPrefix} step 1`, description },
			draft: true,
		});
		assert.equal(first.category, "step");
		const { data: second } = await createStep(contributor, {
			workflowPersistentId,
			body: { label: `${labelPrefix} step 0`, description, stepNo: 1 },
			draft: true,
		});
		const { data: substep } = await createSubstep(contributor, {
			workflowPersistentId,
			stepPersistentId: first.persistentId,
			body: { label: `${labelPrefix} substep`, description },
			draft: true,
		});

		const { data: updated } = await updateStep(contributor, {
			workflowPersistentId,
			persistentId: substep.persistentId,
			body: { label: `${labelPrefix} substep, updated`, description },
			draft: true,
		});
		assert.equal(updated.label, `${labelPrefix} substep, updated`);

		const { data } = await getWorkflow(contributor, {
			persistentId: workflowPersistentId,
			draft: true,
		});
		assert.deepEqual(
			data.composedOf.map((step) => step.persistentId),
			[second.persistentId, first.persistentId],
			"steps in order, `stepNo` inserts",
		);
		assert.deepEqual(
			data.composedOf[1]!.composedOf.map((step) => step.label),
			[`${labelPrefix} substep, updated`],
		);

		await deleteWorkflow(contributor, { persistentId: workflowPersistentId, draft: true });
		drafts.delete(workflowPersistentId);
		assert.equal(
			await getStatus(
				getWorkflow(contributor, { persistentId: workflowPersistentId, draft: true }),
			),
			404,
		);
	});
});
