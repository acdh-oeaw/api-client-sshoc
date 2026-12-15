/** Vocabularies, their concepts, and property types. */

import { defineEndpoint, jsonHeaders, path, type NoParams } from "../endpoint.ts";
import type { Paginated, PaginationParams, UrlString } from "../items/types.ts";
import type { RequestDescriptor } from "../request.ts";
import type {
	ConceptDetails,
	ConceptInput,
	ConceptRelation,
	PropertyType,
	PropertyTypeInput,
	PropertyTypeUpdateInput,
	Vocabulary,
	VocabularyDetails,
} from "./types.ts";

/* ================================================================================================
 * Vocabularies.
 * ============================================================================================== */

export interface VocabularyList extends Paginated {
	vocabularies: Array<Vocabulary>;
}

/** Lists vocabularies. */
export const getVocabularies = /* @__PURE__ */ defineEndpoint(
	(params: PaginationParams): RequestDescriptor<VocabularyList> => {
		return {
			method: "GET",
			path: "/api/vocabularies",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type VocabularyParams = { code: string };

/** Returns a vocabulary, with a page of its concepts (`page` and `perpage`). */
export const getVocabulary = /* @__PURE__ */ defineEndpoint(
	(params: PaginationParams & VocabularyParams): RequestDescriptor<VocabularyDetails> => {
		const { code, ...searchParams } = params;
		return {
			method: "GET",
			path: path`/api/vocabularies/${code}`,
			searchParams,
			responseType: "json",
		};
	},
);

/** Returns a vocabulary in skos turtle format. */
export const exportVocabulary = /* @__PURE__ */ defineEndpoint(
	(params: VocabularyParams): RequestDescriptor<string> => {
		return {
			method: "GET",
			path: path`/api/vocabularies/${params.code}/export`,
			headers: { accept: "text/turtle" },
			responseType: "text",
		};
	},
);

function createVocabularyFormData(code: string, file: Blob): FormData {
	const formData = new FormData();
	/** The API reads the vocabulary code from the file name. */
	formData.append("ttl", file, `${code}.ttl`);
	return formData;
}

export type CreateVocabularyParams = VocabularyParams & {
	/**
	 * Close the vocabulary to new concepts.
	 *
	 * @default false
	 */
	closed?: boolean;
	/** Skos vocabulary in turtle format. */
	file: Blob;
};

/**
 * Creates a vocabulary from a skos turtle file. Requires the "moderator" role. The request body
 * is `FormData`, so the request descriptor is not serializable.
 */
export const createVocabulary = /* @__PURE__ */ defineEndpoint(
	(params: CreateVocabularyParams): RequestDescriptor<Vocabulary> => {
		const { code, file, ...searchParams } = params;
		return {
			method: "POST",
			path: "/api/vocabularies",
			searchParams,
			body: createVocabularyFormData(code, file),
			responseType: "json",
			timeout: false,
			retries: 0,
		};
	},
);

export type UpdateVocabularyParams = CreateVocabularyParams & {
	/**
	 * Also remove concepts which are used in item properties, and those properties.
	 *
	 * @default false
	 */
	force?: boolean;
};

/**
 * Replaces a vocabulary with a skos turtle file. Requires the "moderator" role. The request body
 * is `FormData`, so the request descriptor is not serializable.
 */
export const updateVocabulary = /* @__PURE__ */ defineEndpoint(
	(params: UpdateVocabularyParams): RequestDescriptor<Vocabulary> => {
		const { code, file, ...searchParams } = params;
		return {
			method: "PUT",
			path: path`/api/vocabularies/${code}`,
			searchParams,
			body: createVocabularyFormData(code, file),
			responseType: "json",
			timeout: false,
		};
	},
);

/** Deletes a vocabulary. Requires the "moderator" role. */
export const deleteVocabulary = /* @__PURE__ */ defineEndpoint(
	(
		params: VocabularyParams & {
			/**
			 * Also delete vocabularies used in item properties, and those properties.
			 *
			 * @default false
			 */
			force?: boolean;
		},
	): RequestDescriptor<undefined> => {
		const { code, ...searchParams } = params;
		return {
			method: "DELETE",
			path: path`/api/vocabularies/${code}`,
			searchParams,
			responseType: "void",
		};
	},
);

/** Opens a vocabulary to new concepts. Requires the "moderator" role. */
export const openVocabulary = /* @__PURE__ */ defineEndpoint(
	(params: VocabularyParams): RequestDescriptor<Vocabulary> => {
		return {
			method: "PUT",
			path: path`/api/vocabularies/${params.code}/open`,
			responseType: "json",
		};
	},
);

/** Closes a vocabulary to new concepts. Requires the "moderator" role. */
export const closeVocabulary = /* @__PURE__ */ defineEndpoint(
	(params: VocabularyParams): RequestDescriptor<Vocabulary> => {
		return {
			method: "PUT",
			path: path`/api/vocabularies/${params.code}/close`,
			responseType: "json",
		};
	},
);

/* ================================================================================================
 * Concepts.
 * ============================================================================================== */

export type ConceptParams = { code: string; vocabularyCode: string };

/** Returns a concept. */
export const getConcept = /* @__PURE__ */ defineEndpoint(
	(params: ConceptParams): RequestDescriptor<ConceptDetails> => {
		return {
			method: "GET",
			path: path`/api/vocabularies/${params.vocabularyCode}/concepts/${params.code}`,
			responseType: "json",
		};
	},
);

/**
 * Adds a concept to an open vocabulary. Requires the "contributor" role. Concepts are created as
 * candidates by default, which moderators approve with `commitConcept`.
 *
 * The vocabulary must be allowed by a property type, otherwise the API fails to index the concept
 * (500).
 */
export const createConcept = /* @__PURE__ */ defineEndpoint(
	(
		params: Pick<ConceptParams, "vocabularyCode"> & {
			body: ConceptInput;
			/** @default true */
			candidate?: boolean;
		},
	): RequestDescriptor<ConceptDetails> => {
		const { body, vocabularyCode, ...searchParams } = params;
		return {
			method: "POST",
			path: path`/api/vocabularies/${vocabularyCode}/concepts`,
			searchParams,
			body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/**
 * Updates a concept. Requires the "moderator" role. Replaces the concept, omitted `notation`,
 * `definition` and `relatedConcepts` are cleared.
 *
 * `code` is required in the body (400 otherwise), but a different value is ignored, the code in the
 * path identifies the concept.
 */
export const updateConcept = /* @__PURE__ */ defineEndpoint(
	(params: ConceptParams & { body: ConceptInput }): RequestDescriptor<ConceptDetails> => {
		return {
			method: "PUT",
			path: path`/api/vocabularies/${params.vocabularyCode}/concepts/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Approves a candidate concept. Requires the "moderator" role. */
export const commitConcept = /* @__PURE__ */ defineEndpoint(
	(params: ConceptParams): RequestDescriptor<ConceptDetails> => {
		return {
			method: "PUT",
			path: path`/api/vocabularies/${params.vocabularyCode}/concepts/${params.code}/commit`,
			responseType: "json",
		};
	},
);

/**
 * Deletes a concept. Requires the "moderator" role. Remove its related concepts first (with
 * `updateConcept`), the API fails otherwise (500).
 */
export const deleteConcept = /* @__PURE__ */ defineEndpoint(
	(
		params: ConceptParams & {
			/**
			 * Also delete concepts used in item properties, and those properties.
			 *
			 * @default false
			 */
			force?: boolean;
		},
	): RequestDescriptor<undefined> => {
		const { code, vocabularyCode, ...searchParams } = params;
		return {
			method: "DELETE",
			path: path`/api/vocabularies/${vocabularyCode}/concepts/${code}`,
			searchParams,
			responseType: "void",
		};
	},
);

/**
 * Merges other concepts of the same, open vocabulary into a concept. Requires the "moderator" or
 * "system-contributor" role.
 */
export const mergeConcepts = /* @__PURE__ */ defineEndpoint(
	(
		params: ConceptParams & {
			/** Codes of the concepts to merge, in the same vocabulary. */
			with: Array<string>;
		},
	): RequestDescriptor<ConceptDetails> => {
		return {
			method: "POST",
			path: path`/api/vocabularies/${params.vocabularyCode}/concepts/${params.code}/merge`,
			searchParams: { with: params.with },
			responseType: "json",
			retries: 0,
		};
	},
);

/** Lists concept relation types, e.g. "narrower". */
export const getConceptRelations = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<Array<ConceptRelation>> => {
		return { method: "GET", path: "/api/concept-relations", responseType: "json" };
	},
);

export type SearchConceptsParams = PaginationParams & {
	/**
	 * Interpret `q` as search engine query syntax.
	 *
	 * @default false
	 */
	advanced?: boolean;
	/** @default "score" */
	order?: "label" | "score";
	q?: string;
	/** Codes of "concept" property types, e.g. "keyword", other types have no concepts. */
	types?: Array<string>;

	/** Not in the OpenAPI spec: filters on candidate status, see `facets.candidate` in the response. */
	"f.candidate"?: Array<"false" | "true">;
};

export interface SearchConcept {
	candidate: boolean;
	code: string;
	definition?: string;
	label: string;
	notation: string;
	/** Property types using the concept's vocabulary. */
	types: Array<{ code: string }>;
	uri: UrlString;
	vocabulary: { code: string };
}

export interface SearchConceptsResponse extends Paginated {
	concepts: Array<SearchConcept>;
	facets: {
		candidate: Partial<Record<"false" | "true", { checked: boolean; count: number }>>;
	};
	q?: string;
	/** Property types, by code. */
	types: Record<string, { checked: boolean; code: string; count: number; label: string }>;
}

/** Searches concepts. */
export const searchConcepts = /* @__PURE__ */ defineEndpoint(
	(params: SearchConceptsParams): RequestDescriptor<SearchConceptsResponse> => {
		return {
			method: "GET",
			path: "/api/concept-search",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

/** Rebuilds the concept search index. Requires the "administrator" role. */
export const reindexConcepts = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<undefined> => {
		return { method: "PUT", path: "/api/concept-reindex", responseType: "void", timeout: false };
	},
);

/* ================================================================================================
 * Property types.
 * ============================================================================================== */

export interface PropertyTypeList extends Paginated {
	propertyTypes: Array<PropertyType>;
}

/** Lists property types. */
export const getPropertyTypes = /* @__PURE__ */ defineEndpoint(
	(params: PaginationParams & { q?: string }): RequestDescriptor<PropertyTypeList> => {
		return {
			method: "GET",
			path: "/api/property-types",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type PropertyTypeParams = { code: string };

/** Returns a property type. */
export const getPropertyType = /* @__PURE__ */ defineEndpoint(
	(params: PropertyTypeParams): RequestDescriptor<PropertyType> => {
		return { method: "GET", path: path`/api/property-types/${params.code}`, responseType: "json" };
	},
);

/** Creates a property type. Requires the "moderator" role. */
export const createPropertyType = /* @__PURE__ */ defineEndpoint(
	(params: { body: PropertyTypeInput }): RequestDescriptor<PropertyType> => {
		return {
			method: "POST",
			path: "/api/property-types",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates a property type, its `type` is immutable. Requires the "moderator" role. */
export const updatePropertyType = /* @__PURE__ */ defineEndpoint(
	(
		params: PropertyTypeParams & { body: PropertyTypeUpdateInput },
	): RequestDescriptor<PropertyType> => {
		return {
			method: "PUT",
			path: path`/api/property-types/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes a property type. Requires the "moderator" role. */
export const deletePropertyType = /* @__PURE__ */ defineEndpoint(
	(
		params: PropertyTypeParams & {
			/**
			 * Also delete property types used in items, and those properties.
			 *
			 * @default false
			 */
			force?: boolean;
		},
	): RequestDescriptor<undefined> => {
		const { code, ...searchParams } = params;
		return {
			method: "DELETE",
			path: path`/api/property-types/${code}`,
			searchParams,
			responseType: "void",
		};
	},
);

/** Moves property types to new positions (`ord`, starting at 1). Requires the "moderator" role. */
export const reorderPropertyTypes = /* @__PURE__ */ defineEndpoint(
	(params: {
		body: { shifts: Array<{ code: string; ord: number }> };
	}): RequestDescriptor<undefined> => {
		return {
			method: "POST",
			path: "/api/property-types/reorder",
			body: params.body,
			headers: jsonHeaders,
			responseType: "void",
			retries: 0,
		};
	},
);
