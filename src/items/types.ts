import type { Actor, ActorRole } from "../actors/types.ts";
import type { User } from "../users/types.ts";
import type { Concept, ConceptPropertyType, ValuePropertyType } from "../vocabularies/types.ts";

/** Shared item models. Stricter than the upstream spec: fields are only optional when the API omits them. */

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

export interface ItemContributor {
	actor: Actor;
	role: ActorRole;
}

export interface ConceptProperty {
	concept: Concept;
	type: ConceptPropertyType;
}

/** Property type of a `ValueProperty`. */
export interface ItemValuePropertyType extends Omit<ValuePropertyType, "allowedVocabularies"> {
	/** Missing in item details, empty in search results. */
	allowedVocabularies?: [];
}

export interface ValueProperty {
	type: ItemValuePropertyType;
	value: string;
}

/**
 * Discriminated by `type.type`. TypeScript does not narrow on nested discriminants, use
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
	/** Uses "{source-item-id}" as placeholder. Missing (or empty) when not set. */
	urlTemplate?: string;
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
	/** Code of the inverse relation, missing when the relation has none. */
	inverseOf?: string;
	label: string;
}

interface RelatedItemBase {
	description: string;
	id: number;
	label: string;
	persistentId: string;
	/**
	 * Missing when the item is the object of a relation whose type has no inverse (see
	 * `RelatedItemsConverter.convertRelatedItemFromObject` in the backend).
	 */
	relation?: ItemRelation;
}

export interface RelatedMainItem extends RelatedItemBase {
	category: ItemCategory;
	workflowId?: never;
}

export interface RelatedStep extends RelatedItemBase {
	category: "step";
	/** Not in the OpenAPI spec: persistent ID of the step's workflow (see `RelatedStepDto` in the backend). */
	workflowId: string;
}

/** Discriminated union, narrows on `category`: related steps include their `workflowId`. */
export type RelatedItem = RelatedMainItem | RelatedStep;

export const mediaCategories = ["embed", "image", "object", "thumbnail", "video"] as const;

export type MediaCategory = (typeof mediaCategories)[number];

interface MediaDetailsBase {
	category: MediaCategory;
	hasThumbnail: boolean;
	mediaId: string;
	/** Missing when the API cannot determine it, e.g. for uploads without content type. */
	mimeType?: string;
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

/** User who created an item version, in item details. */
export interface ItemInformationContributor extends Omit<User, "email"> {
	/** Only included for moderators. */
	email?: string;
}

export interface ItemDetailsBase<TCategory extends ItemCategoryWithStep> {
	accessibleAt: Array<UrlString>;
	category: TCategory;
	contributors: Array<ItemContributor>;
	description: string;
	externalIds: Array<ItemExternalId>;
	id: number;
	informationContributor: ItemInformationContributor;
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
	/** Not in the OpenAPI spec: substeps, in order. */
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
 * - `label`, `description`, `source` and `thumbnail` are missing. `source` and `thumbnail` are also
 *   missing when the other item has none: a removed `source` can be told by `sourceItemId` missing as
 *   well, a removed `thumbnail` only by reading the other item
 * - `version` and `sourceItemId` are "unaltered"
 * - array entries are `null`, at the same index
 * - `dateCreated` and `dateLastUpdated` are "0001-01-01T00:00:00Z" (year 0, which the backend formats
 *   as year of era 1)
 *
 * `lastInfoUpdate` is never marked, and always the actual date.
 */
export interface ItemDifferences<TItem> {
	equal: boolean;
	item: TItem;
	other: ItemDiff;
}

/** The other item of `ItemDifferences`, of any category. Not in this form in the OpenAPI spec. */
export interface ItemDiff {
	accessibleAt: Array<UrlString | null>;
	category: ItemCategoryWithStep;
	contributors: Array<ItemContributor | null>;
	dateCreated?: IsoDateTimeString;
	dateLastUpdated?: IsoDateTimeString;
	description?: string;
	externalIds: Array<ItemExternalId | null>;
	id: number;
	informationContributor: User;
	label?: string;
	lastInfoUpdate: IsoDateTimeString;
	media: Array<ItemMedia | null>;
	persistentId: string;
	properties: Array<Property | null>;
	relatedItems: Array<RelatedItem | null>;
	source?: SourceBasic;
	sourceItemId?: string;
	status: ItemStatus;
	thumbnail?: ItemMedia;
	version?: string;
}

/* ================================================================================================
 * Item input (request bodies), shared by all categories.
 * ============================================================================================== */

/** References an existing concept, by vocabulary and code, or by URI (verified against the API). */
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
	/** Media needs to be uploaded or registered via the media API first. */
	info: { mediaId: string };
}

/**
 * Stricter than the OpenAPI spec, verified against the API: `description` is required (400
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
