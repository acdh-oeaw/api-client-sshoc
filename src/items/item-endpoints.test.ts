import * as assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getCurrentUser } from "../auth.ts";
import { resolveUrl, type RequestDescriptor } from "../request.ts";
import { getDatasets, getDatasetVersionDiff } from "./datasets.ts";
import { getPublicationMerge, mergePublications } from "./publications.ts";
import {
	createStep,
	createSubstep,
	getStep,
	getStepHistory,
	revertStepVersion,
	updateStep,
} from "./steps.ts";
import { deleteToolVersion, patchTool } from "./tools.ts";
import { commitTrainingMaterialDraft } from "./training-materials.ts";

const config = { baseUrl: "https://api.test" };

function url(descriptor: RequestDescriptor<unknown, string>): string {
	return resolveUrl(config, descriptor).toString().slice(config.baseUrl.length);
}

describe("item endpoints", () => {
	it("passes list params as search params", () => {
		const request = getDatasets.request({ page: 2, perpage: 10, approved: false });
		assert.equal(request.method, "GET");
		assert.equal(url(request), "/api/datasets?page=2&perpage=10&approved=false");
	});

	it("allows omitting optional params", () => {
		assert.equal(url(getDatasets.request()), "/api/datasets");
		assert.equal(url(getCurrentUser.request()), "/api/auth/me");
	});

	it("puts step locators in the path, other params in the search params", () => {
		const request = getStep.request({
			workflowPersistentId: "w/1",
			persistentId: "s 1",
			draft: true,
		});
		assert.equal(url(request), "/api/workflows/w%2F1/steps/s%201?draft=true");
	});

	it("creates steps and substeps", () => {
		const body = { label: "Step", description: "", stepNo: 1 };
		const step = createStep.request({ workflowPersistentId: "w1", body, draft: true });
		assert.equal(step.method, "POST");
		assert.equal(url(step), "/api/workflows/w1/steps?draft=true");
		assert.deepEqual(step.body, body);
		assert.equal(step.retries, 0);

		const substep = createSubstep.request({
			workflowPersistentId: "w1",
			stepPersistentId: "s1",
			body,
		});
		assert.equal(url(substep), "/api/workflows/w1/steps/s1/steps");
		assert.deepEqual(substep.body, body);
	});

	it("separates body from search params on update", () => {
		const body = { label: "Step", description: "" };
		const request = updateStep.request({
			workflowPersistentId: "w1",
			persistentId: "s1",
			body,
			approved: false,
		});
		assert.equal(request.method, "PUT");
		assert.equal(url(request), "/api/workflows/w1/steps/s1?approved=false");
		assert.deepEqual(request.body, body);
		assert.equal(request.headers?.["content-type"], "application/json");
	});

	it("allows partial bodies for patch", () => {
		const request = patchTool.request({ persistentId: "t1", body: { label: "Tool" } });
		assert.equal(request.method, "PATCH");
		assert.equal(url(request), "/api/tools-services/t1");
		assert.deepEqual(request.body, { label: "Tool" });
	});

	it("builds version paths", () => {
		const remove = deleteToolVersion.request({ persistentId: "t1", versionId: 42 });
		assert.equal(remove.method, "DELETE");
		assert.equal(remove.responseType, "void");
		assert.equal(url(remove), "/api/tools-services/t1/versions/42");

		const revert = revertStepVersion.request({
			workflowPersistentId: "w1",
			persistentId: "s1",
			versionId: 7,
		});
		assert.equal(revert.method, "PUT");
		assert.equal(url(revert), "/api/workflows/w1/steps/s1/versions/7/revert");
	});

	it("builds history, commit and diff requests", () => {
		assert.equal(
			url(getStepHistory.request({ workflowPersistentId: "w1", persistentId: "s1", draft: true })),
			"/api/workflows/w1/steps/s1/history?draft=true",
		);

		const commit = commitTrainingMaterialDraft.request({ persistentId: "m1" });
		assert.equal(commit.method, "POST");
		assert.equal(url(commit), "/api/training-materials/m1/commit");
		assert.equal(commit.retries, 0);

		assert.equal(
			url(
				getDatasetVersionDiff.request({
					persistentId: "d1",
					versionId: 3,
					with: "d2",
					otherVersionId: 4,
				}),
			),
			"/api/datasets/d1/versions/3/diff?with=d2&otherVersionId=4",
		);
	});

	it("repeats `with` for merges", () => {
		assert.equal(
			url(getPublicationMerge.request({ persistentId: "p1", with: ["p2", "p3"] })),
			"/api/publications/p1/merge?with=p2&with=p3",
		);

		const body = { label: "Merged", description: "" };
		const merge = mergePublications.request({ with: ["p1", "p2"], body });
		assert.equal(merge.method, "POST");
		assert.equal(url(merge), "/api/publications/merge?with=p1&with=p2");
		assert.deepEqual(merge.body, body);
	});
});
