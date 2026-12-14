import type { Paginated, UrlString } from "../items/types.ts";

export interface Vocabulary {
	accessibleAt?: UrlString;
	closed: boolean;
	code: string;
	label: string;
	namespace: string;
	scheme: string;
}

export const valuePropertyTypeKinds = ["boolean", "date", "float", "int", "string", "url"] as const;

export type ValuePropertyTypeKind = (typeof valuePropertyTypeKinds)[number];

interface PropertyTypeBase {
	allowedVocabularies: Array<Vocabulary>;
	code: string;
	/** Missing when not set. */
	groupName?: string;
	hidden: boolean;
	label: string;
	ord: number;
}

export interface ConceptPropertyType extends PropertyTypeBase {
	type: "concept";
}

export interface ValuePropertyType extends PropertyTypeBase {
	type: ValuePropertyTypeKind;
}

export type PropertyType = ConceptPropertyType | ValuePropertyType;

export interface Concept {
	candidate: boolean;
	code: string;
	definition?: string;
	label: string;
	notation: string;
	uri: UrlString;
	vocabulary: Vocabulary;
}
/** Vocabulary returned by `getVocabulary`, with a page of its concepts. */
export interface VocabularyDetails extends Vocabulary {
	conceptResults: ConceptList;
	description?: string;
}

export interface ConceptList extends Paginated {
	concepts: Array<ConceptDetails>;
}

export interface ConceptRelation {
	code: string;
	label: string;
}

export interface RelatedConcept extends Concept {
	relation: ConceptRelation;
}

/** Concept returned by `getConcept`, with related concepts. */
export interface ConceptDetails extends Concept {
	relatedConcepts: Array<RelatedConcept>;
}

/** Reference to a related concept, by code and vocabulary, or by URI. */
export type RelatedConceptInput = (
	| { code: string; vocabulary: { code: string } }
	| { uri: UrlString }
) & { relation: { code: string } };

export interface ConceptInput {
	code: string;
	definition?: string;
	label: string;
	notation?: string;
	relatedConcepts?: Array<RelatedConceptInput>;
	uri?: UrlString;
}

export interface PropertyTypeInput {
	/**
	 * Codes of the vocabularies allowed for "concept" property types. Must be omitted for other
	 * types, even when empty (400 otherwise).
	 */
	allowedVocabularies?: Array<string>;
	code: string;
	groupName?: string;
	hidden?: boolean;
	label?: string;
	ord?: number;
	/** Immutable after creation. */
	type?: PropertyType["type"];
}
