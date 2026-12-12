import type { User } from "../users/types.ts";

/** Shared item models. Stricter than the upstream spec: fields are only optional when the api omits them. */

/** ISO 8601 date-time, e.g. "2026-12-04T13:19:40Z". */
export type IsoDateTimeString = string;
export type UrlString = string;

export const itemCategories = [
	"dataset",
	"publication",
	"tool-or-service",
	"training-material",
	"workflow",
] as const;

export type ItemCategory = (typeof itemCategories)[number];

/** Workflow steps are items too, but only returned when explicitly requested. */
export type ItemCategoryWithStep = ItemCategory | "step";

export const itemStatuses = [
	"approved",
	"deprecated",
	"disapproved",
	"draft",
	"ingested",
	"suggested",
] as const;

export type ItemStatus = (typeof itemStatuses)[number];

export interface ActorSource {
	code: string;
	label: string;
	ord: number;
	/** Uses "{source-actor-id}" as placeholder. */
	urlTemplate: UrlString;
}

export interface ActorExternalId {
	identifier: string;
	identifierService: ActorSource;
}

export interface Actor {
	affiliations: Array<Actor>;
	email?: string;
	externalIds: Array<ActorExternalId>;
	id: number;
	name: string;
	website?: UrlString;
}

export interface ActorRole {
	code: string;
	label: string;
	ord: number;
}

export interface ItemContributor {
	actor: Actor;
	role: ActorRole;
}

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
	groupName: string;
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

export interface ConceptProperty {
	concept: Concept;
	type: ConceptPropertyType;
}

export interface ValueProperty {
	type: ValuePropertyType;
	value: string;
}

/**
 * Discriminated by `type.type`. Typescript does not narrow on nested discriminants, use
 * `isConceptProperty` and `isValueProperty`.
 */
export type Property = ConceptProperty | ValueProperty;

export function isConceptProperty(property: Property): property is ConceptProperty {
	return property.type.type === "concept";
}

export function isValueProperty(property: Property): property is ValueProperty {
	return property.type.type !== "concept";
}

export interface Source {
	id: number;
	label: string;
	lastHarvestedDate?: IsoDateTimeString;
	url: UrlString;
	/** Uses "{source-item-id}" as placeholder. */
	urlTemplate: UrlString;
}

/* ================================================================================================
 * Item details, shared by all categories.
 * ============================================================================================== */

/** Service of an external identifier, e.g. "wikidata". */
export interface ItemSource {
	code: string;
	label: string;
	ord: number;
	/** Uses "{source-item-id}" as placeholder, may be empty. */
	urlTemplate: string;
}

export interface ItemExternalId {
	identifier: string;
	identifierService: ItemSource;
}

export interface SourceBasic {
	id: number;
	label: string;
	url: UrlString;
	/** Uses "{source-item-id}" as placeholder. */
	urlTemplate: UrlString;
}

export interface ItemRelation {
	code: string;
	/** Code of the inverse relation. */
	inverseOf: string;
	label: string;
}

export interface RelatedItem {
	category: ItemCategoryWithStep;
	description: string;
	id: number;
	label: string;
	persistentId: string;
	relation: ItemRelation;
	/** Not in the openapi spec: persistent id of the workflow, for related steps. */
	workflowId?: string;
}

export const mediaCategories = ["embed", "image", "object", "thumbnail", "video"] as const;

export type MediaCategory = (typeof mediaCategories)[number];

interface MediaDetailsBase {
	category: MediaCategory;
	hasThumbnail: boolean;
	mediaId: string;
	mimeType: string;
}

export interface UploadedMediaDetails extends MediaDetailsBase {
	filename: string;
	location?: never;
}

export interface ExternalMediaDetails extends MediaDetailsBase {
	filename?: never;
	location: { sourceUrl: UrlString };
}

/** Either uploaded (`filename`) or external (`location`), narrows on `location != null`. */
export type MediaDetails = ExternalMediaDetails | UploadedMediaDetails;

export interface ItemMedia {
	caption?: string;
	concept?: Concept;
	info: MediaDetails;
}

export interface ItemDetailsBase<TCategory extends ItemCategoryWithStep> {
	accessibleAt: Array<UrlString>;
	category: TCategory;
	contributors: Array<ItemContributor>;
	description: string;
	externalIds: Array<ItemExternalId>;
	id: number;
	informationContributor: User;
	label: string;
	lastInfoUpdate: IsoDateTimeString;
	media: Array<ItemMedia>;
	persistentId: string;
	properties: Array<Property>;
	relatedItems: Array<RelatedItem>;
	/** Present together with `sourceItemId`. */
	source?: SourceBasic;
	sourceItemId?: string;
	status: ItemStatus;
	thumbnail?: ItemMedia;
	version?: string;
}

export interface Dataset extends ItemDetailsBase<"dataset"> {
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
}

export interface Publication extends ItemDetailsBase<"publication"> {
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
}

export interface Tool extends ItemDetailsBase<"tool-or-service"> {}

export interface TrainingMaterial extends ItemDetailsBase<"training-material"> {
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
}

export const workflowFlags = ["HANDLE_TO_BE_ISSUED"] as const;

export type WorkflowFlag = (typeof workflowFlags)[number];

export interface Workflow extends ItemDetailsBase<"workflow"> {
	/** Steps, in order. */
	composedOf: Array<Step>;
	flags: Array<WorkflowFlag>;
}

export interface Step extends ItemDetailsBase<"step"> {
	/** Not in the openapi spec: substeps, in order. */
	composedOf: Array<Step>;
}

/** Discriminated union, narrows on `category`. */
export type Item = Dataset | Publication | Tool | TrainingMaterial | Workflow;

/** Minimal item details, e.g. in lists of items of any category. */
export interface ItemBasic<TCategory extends ItemCategoryWithStep = ItemCategoryWithStep> {
	category: TCategory;
	id: number;
	label: string;
	lastInfoUpdate: IsoDateTimeString;
	persistentId: string;
	version?: string;
}

export interface ItemBasicExtended<
	TCategory extends ItemCategoryWithStep = ItemCategoryWithStep,
> extends ItemBasic<TCategory> {
	/** Missing in `getContributedItems`. */
	informationContributor?: User;
	status: ItemStatus;
}

/** Version history entry. */
export interface ItemHistoryEntry<
	TCategory extends ItemCategoryWithStep = ItemCategoryWithStep,
> extends ItemBasicExtended<TCategory> {
	informationContributor: User;
}

/**
 * Item compared to another item (version), with unchanged fields marked in `other` (see
 * `ItemsComparator.java` in the backend):
 *
 * - `label`, `description`, `source` and `thumbnail` are `null` or missing
 * - `version` and `sourceItemId` are "unaltered"
 * - array entries are `null`, at the same index
 * - dates are "0000-01-01T00:00:00Z"
 */
export interface ItemDifferences<TItem> {
	equal: boolean;
	item: TItem;
	other: ItemDiff;
}

/** The other item of `ItemDifferences`, of any category. Not in this form in the openapi spec. */
export interface ItemDiff {
	accessibleAt: Array<UrlString | null>;
	category: ItemCategoryWithStep;
	contributors: Array<ItemContributor | null>;
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
	description?: string | null;
	externalIds: Array<ItemExternalId | null>;
	id: number;
	informationContributor: User;
	label?: string | null;
	lastInfoUpdate: IsoDateTimeString;
	media: Array<ItemMedia | null>;
	persistentId: string;
	properties: Array<Property | null>;
	relatedItems: Array<RelatedItem | null>;
	source?: SourceBasic | null;
	sourceItemId?: string;
	status: ItemStatus;
	thumbnail?: ItemMedia | null;
	version?: string;
}

/* ================================================================================================
 * Item input (request bodies), shared by all categories.
 * ============================================================================================== */

/** References an existing concept, by vocabulary and code, or by uri (verified against the api). */
export type ConceptRef = { code: string; vocabulary: { code: string } } | { uri: UrlString };

export interface ConceptPropertyInput {
	concept: ConceptRef;
	type: { code: string };
	value?: never;
}

export interface ValuePropertyInput {
	concept?: never;
	type: { code: string };
	value: string;
}

export type PropertyInput = ConceptPropertyInput | ValuePropertyInput;

export interface ItemMediaInput {
	caption?: string;
	concept?: ConceptRef;
	/** Media needs to be uploaded or registered via the media api first. */
	info: { mediaId: string };
}

/**
 * Stricter than the openapi spec, verified against the api: `description` is required (400
 * otherwise), and so is `relation` on related items (500 otherwise).
 */
export interface ItemInputBase {
	accessibleAt?: Array<UrlString>;
	contributors?: Array<{ actor: { id: number }; role: { code: string } }>;
	description: string;
	externalIds?: Array<{ identifier: string; identifierService: { code: string } }>;
	label: string;
	media?: Array<ItemMediaInput>;
	properties?: Array<PropertyInput>;
	relatedItems?: Array<{ persistentId: string; relation: { code: string } }>;
	source?: { id: number };
	sourceItemId?: string;
	thumbnail?: ItemMediaInput;
	version?: string;
}

export interface DatasetInput extends ItemInputBase {
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
}

export interface PublicationInput extends ItemInputBase {
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
}

export interface ToolInput extends ItemInputBase {}

export interface TrainingMaterialInput extends ItemInputBase {
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
}

export interface WorkflowInput extends ItemInputBase {}

export interface StepInput extends ItemInputBase {
	/** Position in the workflow (or parent step), starting at 1. Appended when omitted. */
	stepNo?: number;
}

/* ================================================================================================
 * Item relations, sources and comments.
 * ============================================================================================== */

export interface ItemRelationInput {
	code: string;
	/** Code of the inverse relation. */
	inverseOf?: string;
	label: string;
	ord?: number;
}

/** Relation between two items. */
export interface ItemRelatedItem {
	/** Missing when the related item is a draft. */
	object?: ItemBasic;
	relation: ItemRelation;
	subject: ItemBasic;
}

export interface ItemSourceInput {
	code: string;
	label: string;
	ord?: number;
	/** Uses "{source-item-id}" as placeholder. */
	urlTemplate?: string;
}

export interface ItemComment {
	body: string;
	creator: User;
	dateCreated: IsoDateTimeString;
	dateLastUpdated: IsoDateTimeString;
	id: number;
}

export interface ItemCommentInput {
	body: string;
}

/* ================================================================================================
 * Pagination.
 * ============================================================================================== */

export interface Paginated {
	/** Number of items on the current page. */
	count: number;
	/** Total number of items. */
	hits: number;
	page: number;
	pages: number;
	perpage: number;
}

export type PaginationParams = {
	/**
	 * Starts at 1.
	 *
	 * @default 1
	 */
	page?: number;
	/**
	 * Must be between 1 and 100.
	 *
	 * @default 20
	 */
	perpage?: number;
};
