/** Type-level checks of the vocabulary, concept and property type endpoints against the spec. */

import type { Operations as Op } from "../generated/api.ts";
import type {
	Conforms,
	DataOf,
	Expect,
	ParamsOf,
	Renamed,
	SpecBody,
	SpecData,
	SpecParams,
} from "../test-utils/spec-drift.ts";
import type {
	closeVocabulary,
	commitConcept,
	createConcept,
	createPropertyType,
	createVocabulary,
	deleteConcept,
	deletePropertyType,
	deleteVocabulary,
	getConcept,
	getConceptRelations,
	getPropertyType,
	getPropertyTypes,
	getVocabularies,
	getVocabulary,
	mergeConcepts,
	openVocabulary,
	reorderPropertyTypes,
	searchConcepts,
	updateConcept,
	updatePropertyType,
	updateVocabulary,
} from "./vocabularies.ts";

type ConceptSpecParams<T> = Renamed<T, "vocabulary-code", "vocabularyCode">;

type MultipartParams<T> = Omit<T, "file" | "code">;

export type Checks = [
	Expect<Conforms<SpecParams<Op["getVocabularies"]>, ParamsOf<typeof getVocabularies>>>,
	Expect<Conforms<SpecData<Op["getVocabularies"]>, DataOf<typeof getVocabularies>>>,
	Expect<Conforms<SpecParams<Op["getVocabulary"]>, ParamsOf<typeof getVocabulary>>>,
	Expect<Conforms<SpecData<Op["getVocabulary"]>, DataOf<typeof getVocabulary>>>,
	Expect<
		Conforms<SpecParams<Op["createVocabulary"]>, MultipartParams<ParamsOf<typeof createVocabulary>>>
	>,
	Expect<Conforms<SpecData<Op["createVocabulary"]>, DataOf<typeof createVocabulary>>>,
	Expect<
		Conforms<
			Omit<SpecParams<Op["updateVocabulary"]>, "code">,
			MultipartParams<ParamsOf<typeof updateVocabulary>>
		>
	>,
	Expect<Conforms<SpecData<Op["updateVocabulary"]>, DataOf<typeof updateVocabulary>>>,
	Expect<Conforms<SpecParams<Op["deleteVocabulary"]>, ParamsOf<typeof deleteVocabulary>>>,
	Expect<Conforms<SpecParams<Op["openVocabulary"]>, ParamsOf<typeof openVocabulary>>>,
	Expect<Conforms<SpecData<Op["openVocabulary"]>, DataOf<typeof openVocabulary>>>,
	Expect<Conforms<SpecParams<Op["closeVocabulary"]>, ParamsOf<typeof closeVocabulary>>>,
	Expect<Conforms<SpecData<Op["closeVocabulary"]>, DataOf<typeof closeVocabulary>>>,

	Expect<Conforms<ConceptSpecParams<SpecParams<Op["getConcept"]>>, ParamsOf<typeof getConcept>>>,
	Expect<Conforms<SpecData<Op["getConcept"]>, DataOf<typeof getConcept>>>,
	Expect<
		Conforms<
			ConceptSpecParams<SpecParams<Op["createConcept"]>>,
			Omit<ParamsOf<typeof createConcept>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["createConcept"]>, ParamsOf<typeof createConcept>["body"]>>,
	Expect<Conforms<SpecData<Op["createConcept"]>, DataOf<typeof createConcept>>>,
	Expect<
		Conforms<
			ConceptSpecParams<SpecParams<Op["updateConcept"]>>,
			Omit<ParamsOf<typeof updateConcept>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateConcept"]>, ParamsOf<typeof updateConcept>["body"]>>,
	Expect<Conforms<SpecData<Op["updateConcept"]>, DataOf<typeof updateConcept>>>,
	Expect<
		Conforms<ConceptSpecParams<SpecParams<Op["commitConcept"]>>, ParamsOf<typeof commitConcept>>
	>,
	Expect<Conforms<SpecData<Op["commitConcept"]>, DataOf<typeof commitConcept>>>,
	Expect<
		Conforms<ConceptSpecParams<SpecParams<Op["deleteConcept"]>>, ParamsOf<typeof deleteConcept>>
	>,
	Expect<
		Conforms<ConceptSpecParams<SpecParams<Op["mergeConcepts"]>>, ParamsOf<typeof mergeConcepts>>
	>,
	Expect<Conforms<SpecData<Op["getAllConceptRelations"]>, DataOf<typeof getConceptRelations>>>,
	Expect<Conforms<SpecParams<Op["searchConcepts"]>, ParamsOf<typeof searchConcepts>>>,
	/** Facets narrowed to the known "candidate" facet. */
	Expect<
		Conforms<
			SpecData<Op["searchConcepts"]>,
			DataOf<typeof searchConcepts>,
			".facets[string]" | ".facets[string][string]"
		>
	>,

	Expect<Conforms<SpecParams<Op["getPropertyTypes"]>, ParamsOf<typeof getPropertyTypes>>>,
	Expect<Conforms<SpecData<Op["getPropertyTypes"]>, DataOf<typeof getPropertyTypes>>>,
	Expect<Conforms<SpecParams<Op["getPropertyType"]>, ParamsOf<typeof getPropertyType>>>,
	Expect<Conforms<SpecData<Op["getPropertyType"]>, DataOf<typeof getPropertyType>>>,
	Expect<Conforms<SpecBody<Op["createPropertyType"]>, ParamsOf<typeof createPropertyType>["body"]>>,
	Expect<Conforms<SpecData<Op["createPropertyType"]>, DataOf<typeof createPropertyType>>>,
	Expect<
		Conforms<
			SpecParams<Op["updatePropertyType"]>,
			Omit<ParamsOf<typeof updatePropertyType>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updatePropertyType"]>, ParamsOf<typeof updatePropertyType>["body"]>>,
	Expect<Conforms<SpecData<Op["updatePropertyType"]>, DataOf<typeof updatePropertyType>>>,
	Expect<Conforms<SpecParams<Op["deletePropertyType"]>, ParamsOf<typeof deletePropertyType>>>,
	Expect<
		Conforms<SpecBody<Op["reorderPropertyTypes"]>, ParamsOf<typeof reorderPropertyTypes>["body"]>
	>,
];
