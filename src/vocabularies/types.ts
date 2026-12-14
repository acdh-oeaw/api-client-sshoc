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
	/**
	 * Vocabularies whose concepts are allowed as values, only meaningful for "concept" property
	 * types. Empty for other types, unless set with `updatePropertyType`, which does not check the
	 * type.
	 */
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

interface PropertyTypeInputBase {
	code: string;
	groupName?: string;
	/** @default false */
	hidden?: boolean;
	label: string;
	/** Position, starting at 1, defaults to the end. */
	ord?: number;
}

export interface ConceptPropertyTypeInput extends PropertyTypeInputBase {
	/** Codes of the vocabularies whose concepts are allowed as values. */
	allowedVocabularies?: Array<string>;
	type: "concept";
}

export interface ValuePropertyTypeInput extends PropertyTypeInputBase {
	/** Not allowed for other types than "concept", even when empty (400 otherwise). */
	allowedVocabularies?: never;
	type: ValuePropertyTypeKind;
}

/** Input of `createPropertyType`, discriminated by `type`. */
export type PropertyTypeInput = ConceptPropertyTypeInput | ValuePropertyTypeInput;

/**
 * Input of `updatePropertyType`. Replaces `label`, `groupName` and `hidden`, so omitted ones are
 * cleared (`hidden` resets to `false`), while omitted `allowedVocabularies` and `ord` are kept.
 */
export interface PropertyTypeUpdateInput {
	/**
	 * Replaces the allowed vocabularies, only meaningful for "concept" property types. Unlike
	 * `createPropertyType`, the API does not reject them for other types.
	 */
	allowedVocabularies?: Array<string>;
	/** Ignored, the code in the path identifies the property type. */
	code?: string;
	groupName?: string;
	/** @default false */
	hidden?: boolean;
	label: string;
	/** Position, starting at 1. */
	ord?: number;
	/** Immutable, must match the current type if given (400 otherwise). */
	type?: PropertyType["type"];
}
