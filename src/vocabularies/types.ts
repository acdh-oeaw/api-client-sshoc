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
	code: string;
	/** Missing when not set. */
	groupName?: string;
	hidden: boolean;
	label: string;
	ord: number;
}

export interface ConceptPropertyType extends PropertyTypeBase {
	/** Vocabularies whose concepts are allowed as values. */
	allowedVocabularies: Array<Vocabulary>;
	type: "concept";
}

export interface ValuePropertyType extends PropertyTypeBase {
	/**
	 * Always empty, only "concept" property types have allowed vocabularies. The API does not enforce
	 * this when updating property types, but `PropertyTypeUpdateInput` does.
	 *
	 * @see https://github.com/SSHOC/sshoc-marketplace-backend/issues/656
	 */
	allowedVocabularies: [];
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

interface PropertyTypeUpdateInputBase {
	/** Ignored, the code in the path identifies the property type. */
	code?: string;
	groupName?: string;
	/** @default false */
	hidden?: boolean;
	label: string;
	/** Position, starting at 1. */
	ord?: number;
}

export interface ConceptPropertyTypeUpdateInput extends PropertyTypeUpdateInputBase {
	/** Codes of the vocabularies whose concepts are allowed as values, replaces the current ones. */
	allowedVocabularies?: Array<string>;
	/** Immutable, must match the current type (400 otherwise). */
	type: "concept";
}

export interface ValuePropertyTypeUpdateInput extends PropertyTypeUpdateInputBase {
	/**
	 * Only "concept" property types have allowed vocabularies, which require `type: "concept"`.
	 * Unlike `createPropertyType`, the API does not reject them for other types.
	 */
	allowedVocabularies?: [];
	/** Immutable, must match the current type if given (400 otherwise). */
	type?: ValuePropertyTypeKind;
}

/**
 * Input of `updatePropertyType`. Replaces `label`, `groupName` and `hidden`, so omitted ones are
 * cleared (`hidden` resets to `false`), while omitted `allowedVocabularies` and `ord` are kept.
 *
 * Setting `allowedVocabularies` requires `type: "concept"`, which the API checks against the
 * current type.
 */
export type PropertyTypeUpdateInput = ConceptPropertyTypeUpdateInput | ValuePropertyTypeUpdateInput;
