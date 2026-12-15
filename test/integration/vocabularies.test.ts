/**
 * Vocabulary, concept and property type endpoints. The test vocabulary and property type are
 * deleted afterwards, which requires a moderator account.
 */

import * as assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import {
	closeVocabulary,
	commitConcept,
	createConcept,
	createPropertyType,
	createVocabulary,
	deleteConcept,
	deletePropertyType,
	deleteVocabulary,
	exportVocabulary,
	getConcept,
	getConceptRelations,
	getPropertyType,
	getPropertyTypes,
	getVocabularies,
	getVocabulary,
	mergeConcepts,
	openVocabulary,
	searchConcepts,
	updateConcept,
	updatePropertyType,
	updateVocabulary,
	type Config,
} from "../../src/index.ts";
import {
	anonymous,
	contributorCredentials,
	getStatus,
	login,
	moderatorCredentials,
} from "./helpers.ts";

describe("vocabularies, public", () => {
	it("lists and reads vocabularies and concepts", async () => {
		const { data: list } = await getVocabularies(anonymous, { perpage: 5 });
		assert.ok(list.vocabularies.length > 0);
		const { code } = list.vocabularies[0]!;

		const { data: vocabulary } = await getVocabulary(anonymous, { code, perpage: 2 });
		assert.equal(vocabulary.code, code);
		assert.equal(vocabulary.conceptResults.perpage, 2);
		const concept = vocabulary.conceptResults.concepts[0]!;

		const { data } = await getConcept(anonymous, { vocabularyCode: code, code: concept.code });
		assert.equal(data.code, concept.code);
		assert.ok(Array.isArray(data.relatedConcepts));

		const { data: turtle } = await exportVocabulary(anonymous, { code });
		assert.equal(typeof turtle, "string");
		assert.match(turtle, /skos:/);
	});

	it("searches concepts", async () => {
		const { data } = await searchConcepts(anonymous, { q: "data", types: ["keyword"], perpage: 2 });
		assert.ok(data.concepts.length > 0);
		assert.ok("keyword" in data.types);
		assert.ok(data.concepts[0]!.types.some((type) => type.code === "keyword"));

		const { data: relations } = await getConceptRelations(anonymous);
		assert.ok(relations.some((relation) => relation.code === "narrower"));
	});

	it("lists and reads property types", async () => {
		const { data: list } = await getPropertyTypes(anonymous, { perpage: 5 });
		assert.ok(list.propertyTypes.length > 0);

		const { data } = await getPropertyType(anonymous, { code: "keyword" });
		assert.equal(data.type, "concept");
		assert.ok(data.allowedVocabularies.length > 0);
	});
});

describe("vocabularies as moderator", { skip: moderatorCredentials == null }, () => {
	let contributor: Config;
	let moderator: Config;
	const code = `api-client-sshoc-test-${String(Date.now())}`;
	const namespace = `https://example.org/${code}/`;
	let vocabularyCreated = false;
	let propertyTypeCreated = false;
	const valueCode = `${code}-value`;
	let valuePropertyTypeCreated = false;

	function createTurtle(concepts: Array<string>): Blob {
		const lines = [
			/** Concept codes are relative to the declared namespace. */
			`@prefix : <${namespace}> .`,
			"@prefix skos: <http://www.w3.org/2004/02/skos/core#> .",
			"@prefix dcterms: <http://purl.org/dc/terms/> .",
			`<${namespace}> a skos:ConceptScheme ; dcterms:title "api-client-sshoc test"@en .`,
			...concepts.map((concept) => {
				return `<${namespace}${concept}> a skos:Concept ; skos:prefLabel "${concept}"@en ; skos:inScheme <${namespace}> .`;
			}),
		];
		return new Blob([lines.join("\n")], { type: "text/turtle" });
	}

	before(async () => {
		contributor = await login(contributorCredentials.username, contributorCredentials.password);
		moderator = await login(moderatorCredentials!.username, moderatorCredentials!.password);
	});

	after(async () => {
		if (propertyTypeCreated) await getStatus(deletePropertyType(moderator, { code, force: true }));
		if (valuePropertyTypeCreated) {
			await getStatus(deletePropertyType(moderator, { code: valueCode, force: true }));
		}
		if (vocabularyCreated) await getStatus(deleteVocabulary(moderator, { code, force: true }));
	});

	it("creates, updates and deletes a vocabulary and its concepts", async () => {
		const { data: created } = await createVocabulary(moderator, {
			code,
			file: createTurtle(["a"]),
		});
		vocabularyCreated = true;
		assert.equal(created.code, code);
		assert.equal(created.closed, false);

		const { data: updated } = await updateVocabulary(moderator, {
			code,
			file: createTurtle(["a", "b"]),
		});
		assert.equal(updated.code, code);
		const { data: vocabulary } = await getVocabulary(anonymous, { code });
		assert.deepEqual(vocabulary.conceptResults.concepts.map((concept) => concept.code).sort(), [
			"a",
			"b",
		]);

		/** Concepts can only be created in vocabularies used by a property type (500 otherwise). */
		const { data: propertyType } = await createPropertyType(moderator, {
			body: {
				code,
				label: "api-client-sshoc test",
				type: "concept",
				hidden: true,
				allowedVocabularies: [code],
			},
		});
		propertyTypeCreated = true;
		assert.deepEqual(
			propertyType.allowedVocabularies.map((vocabulary) => vocabulary.code),
			[code],
		);

		const { data: candidate } = await createConcept(contributor, {
			vocabularyCode: code,
			body: { code: "c", label: "c" },
		});
		assert.equal(candidate.candidate, true);
		const { data: committed } = await commitConcept(moderator, { vocabularyCode: code, code: "c" });
		assert.equal(committed.candidate, false);

		const { data: concept } = await updateConcept(moderator, {
			vocabularyCode: code,
			code: "c",
			body: {
				code: "c",
				label: "c, updated",
				relatedConcepts: [{ code: "a", vocabulary: { code }, relation: { code: "narrower" } }],
			},
		});
		assert.equal(concept.label, "c, updated");
		assert.deepEqual(
			concept.relatedConcepts.map((related) => [related.code, related.relation.code]),
			[["a", "narrower"]],
		);

		const { data: merged } = await mergeConcepts(moderator, {
			vocabularyCode: code,
			code: "a",
			with: ["b"],
		});
		assert.equal(merged.code, "a");
		assert.equal(await getStatus(getConcept(anonymous, { vocabularyCode: code, code: "b" })), 404);

		/** Related concepts must be removed first (500 otherwise). */
		await updateConcept(moderator, {
			vocabularyCode: code,
			code: "c",
			body: { code: "c", label: "c, updated", relatedConcepts: [] },
		});
		await deleteConcept(moderator, { vocabularyCode: code, code: "c" });
		assert.equal(await getStatus(getConcept(anonymous, { vocabularyCode: code, code: "c" })), 404);

		const { data: closed } = await closeVocabulary(moderator, { code });
		assert.equal(closed.closed, true);
		assert.equal(
			await getStatus(
				createConcept(contributor, { vocabularyCode: code, body: { code: "d", label: "d" } }),
			),
			400,
		);
		const { data: opened } = await openVocabulary(moderator, { code });
		assert.equal(opened.closed, false);

		await deletePropertyType(moderator, { code });
		propertyTypeCreated = false;
		await deleteVocabulary(moderator, { code });
		vocabularyCreated = false;
		assert.equal(await getStatus(getVocabulary(anonymous, { code })), 404);
	});

	it("creates, updates and deletes a property type", async () => {
		const { data: created } = await createPropertyType(moderator, {
			body: { code: valueCode, label: "api-client-sshoc test", type: "string", hidden: true },
		});
		valuePropertyTypeCreated = true;
		assert.equal(created.code, valueCode);
		assert.equal(created.type, "string");
		assert.deepEqual(created.allowedVocabularies, []);

		const { data: updated } = await updatePropertyType(moderator, {
			code: valueCode,
			body: { code: valueCode, label: "api-client-sshoc test, updated", hidden: true },
		});
		assert.equal(updated.label, "api-client-sshoc test, updated");

		/** The required `type` ensures only "concept" property types have allowed vocabularies. */
		assert.equal(
			await getStatus(
				updatePropertyType(moderator, {
					code: valueCode,
					body: { label: "test", type: "concept", allowedVocabularies: ["sshoc-keyword"] },
				}),
			),
			400,
		);
		const { data: unchanged } = await getPropertyType(anonymous, { code: valueCode });
		assert.deepEqual(unchanged.allowedVocabularies, []);

		await deletePropertyType(moderator, { code: valueCode });
		valuePropertyTypeCreated = false;
		assert.equal(await getStatus(getPropertyType(anonymous, { code: valueCode })), 404);
	});
});
