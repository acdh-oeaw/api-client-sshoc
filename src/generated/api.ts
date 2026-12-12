/**
 * Generated from "SSHOC Marketplace API" (api version 0.1.1, openapi 3.1.0).
 * Do not edit manually, run `pnpm run api:generate` instead.
 */

/**
 * Created actor object
 */
export type ActorCore = {
	name: string;
	externalIds?: Array<ActorExternalIdCore>;
	website?: string;
	email?: string;
	affiliations?: Array<ActorId>;
};

export type ActorDto = {
	/**
	 * @format int64
	 */
	id?: number;
	name?: string;
	externalIds?: Array<ActorExternalIdDto>;
	website?: string;
	email?: string;
	affiliations?: Array<unknown>;
	items?: Array<ItemBasicDto>;
};

export type ActorExternalIdCore = {
	identifierService: ActorSourceId;
	identifier: string;
};

export type ActorExternalIdDto = {
	identifierService?: ActorSourceDto;
	identifier?: string;
};

export type ActorHistoryDto = {
	/**
	 * @format int64
	 */
	id: number;
	actor?: ActorCore;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	history?: string;
};

export type ActorId = {
	/**
	 * @format int64
	 */
	id?: number;
};

/**
 * Created actor role object
 */
export type ActorRoleCore = {
	code?: string;
	label: string;
	/**
	 * @format int32
	 */
	ord?: number;
};

export type ActorRoleDto = {
	code?: string;
	label?: string;
	/**
	 * @format int32
	 */
	ord?: number;
};

export type ActorRoleId = {
	code?: string;
};

/**
 * Created actor source object
 */
export type ActorSourceCore = {
	code?: string;
	label: string;
	/**
	 * @format int32
	 */
	ord?: number;
	urlTemplate?: string;
};

export type ActorSourceDto = {
	code?: string;
	label?: string;
	/**
	 * @format int32
	 */
	ord?: number;
	urlTemplate?: string;
};

export type ActorSourceId = {
	code?: string;
};

export type CheckedCount = {
	/**
	 * @format int64
	 */
	count?: number;
	checked?: boolean;
};

export type CollectionContributorDto = {
	actor?: ActorDto;
	role?: ActorRoleDto;
};

export type CollectionCreationContributorDto = {
	actor?: ActorId;
	role?: ActorRoleId;
};

/**
 * Created collection
 */
export type CollectionCreationDto = {
	title?: string;
	description?: string;
	containedItems?: Array<string>;
	visible?: boolean;
	thumbnail?: ItemMediaCore;
	contributors?: Array<CollectionCreationContributorDto>;
	recommended?: boolean;
};

export type CollectionDto = {
	/**
	 * @format int64
	 */
	id?: number;
	title?: string;
	description?: string;
	visible?: boolean;
	collectionItems?: PaginatedCollectionItems;
	contributors?: Array<CollectionContributorDto>;
	/**
	 * @format date-time
	 */
	createdAt?: string;
	/**
	 * @format date-time
	 */
	updatedAt?: string;
	thumbnail?: CollectionThumbnailDto;
	recommended?: boolean;
};

export type CollectionItemDto = {
	/**
	 * @format int64
	 */
	id?: number;
	persistentId?: string;
	comment?: string;
	type?: string;
	title?: string;
	description?: string;
	suggested?: boolean;
};

/**
 * Suggestion for collection
 */
export type CollectionSuggestionCreationDto = {
	itemPersistentId?: string;
	comment?: string;
};

/**
 * Suggestion for collection
 */
export type CollectionSuggestionStatusActionDto = {
	action?: "APPROVE" | "REJECT";
};

export type CollectionThumbnailDto = {
	/**
	 * @format uuid
	 */
	mediaId?: string;
	caption?: string;
	location?: MediaLocation;
	filename?: string;
	mimeType?: string;
	concept?: ConceptBasicDto;
};

export type ConceptBasicDto = {
	code?: string;
	vocabulary?: VocabularyBasicDto;
	label?: string;
	notation?: string;
	definition?: string;
	uri?: string;
	candidate?: boolean;
};

/**
 * Created concept
 */
export type ConceptCore = {
	code: string;
	label: string;
	notation?: string;
	definition?: string;
	uri?: string;
	relatedConcepts?: Array<RelatedConceptCore>;
};

export type ConceptDto = {
	code?: string;
	vocabulary?: VocabularyBasicDto;
	label?: string;
	notation?: string;
	definition?: string;
	uri?: string;
	candidate?: boolean;
	relatedConcepts?: Array<RelatedConceptDto>;
};

export type ConceptId = {
	code?: string;
	vocabulary?: VocabularyId;
	uri?: string;
};

export type ConceptRelationDto = {
	code?: string;
	label?: string;
};

export type ConceptRelationId = {
	code?: string;
};

export type CountedPropertyType = {
	code?: string;
	label?: string;
	/**
	 * @format int64
	 */
	count?: number;
	checked?: boolean;
};

/**
 * Dataset patch
 */
export type DatasetCore = {
	label: string;
	version?: string;
	description?: string;
	contributors?: Array<ItemContributorId>;
	externalIds?: Array<ItemExternalIdCore>;
	properties?: Array<PropertyCore>;
	relatedItems?: Array<RelatedItemCore>;
	media?: Array<ItemMediaCore>;
	thumbnail?: ItemMediaCore;
	accessibleAt?: Array<string>;
	source?: SourceId;
	sourceItemId?: string;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

export type DatasetDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

/**
 * Authorization
 */
export type ImplicitGrantTokenData = {
	token?: string;
	registration?: boolean;
};

export type ItemBasicDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
};

/**
 * Created comment
 */
export type ItemCommentCore = {
	body?: string;
};

export type ItemCommentDto = {
	/**
	 * @format int64
	 */
	id?: number;
	body?: string;
	creator?: UserDto;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

export type ItemContributorDto = {
	actor?: ActorDto;
	role?: ActorRoleDto;
};

export type ItemContributorId = {
	actor?: ActorId;
	role?: ActorRoleId;
};

export type ItemDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
};

export type ItemExtBasicDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
};

export type ItemExternalIdCore = {
	identifierService: ItemExternalIdId;
	identifier: string;
};

export type ItemExternalIdDto = {
	identifierService?: ItemSourceDto;
	identifier?: string;
};

export type ItemExternalIdId = {
	code?: string;
};

export type ItemMediaCore = {
	info?: MediaDetailsId;
	caption?: string;
	concept?: ConceptId;
};

export type ItemMediaDto = {
	info?: MediaDetails;
	caption?: string;
	concept?: ConceptBasicDto;
};

export type ItemRelatedItemDto = {
	subject?: ItemBasicDto;
	object?: ItemBasicDto;
	relation?: ItemRelationDto;
};

/**
 * New type of relation
 */
export type ItemRelationCore = {
	code?: string;
	label?: string;
	inverseOf?: string;
	/**
	 * @format int32
	 */
	ord?: number;
};

export type ItemRelationDto = {
	code?: string;
	label?: string;
	inverseOf?: string;
};

export type ItemRelationId = {
	code?: string;
};

/**
 * Created item source
 */
export type ItemSourceCore = {
	code?: string;
	label: string;
	/**
	 * @format int32
	 */
	ord?: number;
	urlTemplate?: string;
};

export type ItemSourceDto = {
	code?: string;
	label?: string;
	/**
	 * @format int32
	 */
	ord?: number;
	urlTemplate?: string;
};

export type ItemsDifferencesDto = {
	item?: ItemDto;
	equal?: boolean;
	other?: ItemDto;
};

export type JsonLdDocument = {
	"@context"?: Array<unknown>;
	meta?: Meta;
	"@graph"?: Array<unknown>;
};

export type LabeledCheckedCount = {
	/**
	 * @format int64
	 */
	count?: number;
	checked?: boolean;
	label?: string;
};

export type LoginData = {
	username?: string;
	password?: string;
};

export type MediaDetails = {
	/**
	 * @format uuid
	 */
	mediaId?: string;
	category?: "image" | "video" | "embed" | "object" | "thumbnail";
	location?: MediaLocation;
	filename?: string;
	mimeType?: string;
	hasThumbnail?: boolean;
};

export type MediaDetailsId = {
	/**
	 * @format uuid
	 */
	mediaId?: string;
};

/**
 * Media location
 */
export type MediaLocation = {
	/**
	 * @format url
	 */
	sourceUrl?: string;
};

/**
 * Created media source
 */
export type MediaSourceCore = {
	code?: string;
	serviceUrl?: string;
	mediaCategory?: "image" | "video" | "embed" | "object" | "thumbnail";
	/**
	 * @format int32
	 */
	ord?: number;
};

export type MediaSourceDto = {
	code?: string;
	serviceUrl?: string;
	mediaCategory?: "image" | "video" | "embed" | "object" | "thumbnail";
	/**
	 * @format int32
	 */
	ord?: number;
};

export type MediaUploadInfo = {
	/**
	 * @format uuid
	 */
	mediaId?: string;
	filename?: string;
	mimeType?: string;
	/**
	 * @format int32
	 */
	nextChunkNo?: number;
};

export type MessageDto = {
	content?: string;
};

export type Meta = {
	local_identifier?: string;
	entity_type?: string;
	next_page?: PageInfo;
	prev_page?: PageInfo;
	part_of?: PartOf;
};

export type MultiValueMapStringString = {
	all?: Record<string, string>;
	empty?: boolean;
} & Record<string, Array<string>>;

/**
 * Update user password
 */
export type NewPasswordData = {
	newPassword?: string;
	verifiedPassword?: string;
	currentPassword?: string;
};

/**
 * Sign-up
 */
export type OAuthRegistrationData = {
	/**
	 * @format int64
	 */
	id?: number;
	displayName?: string;
	email?: string;
	acceptedRegulations?: boolean;
};

export type OAuthRegistrationDto = {
	/**
	 * @format int64
	 */
	id?: number;
	displayName?: string;
	email?: string;
};

export type PageInfo = {
	local_identifier?: string;
	entity_type?: string;
	/**
	 * @format int64
	 */
	total_items?: number;
};

export type PaginatedActors = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	actors?: Array<ActorDto>;
};

export type PaginatedCollectionItems = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	items?: Array<CollectionItemDto>;
};

export type PaginatedCollections = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	collections?: Array<CollectionDto>;
};

export type PaginatedConcepts = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	concepts?: Array<ConceptDto>;
};

export type PaginatedDatasets = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	datasets?: Array<DatasetDto>;
};

export type PaginatedItemRelation = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	itemRelations?: Array<ItemRelationDto>;
};

export type PaginatedItemsBasicItemBasicDto = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	items?: Array<ItemBasicDto>;
};

export type PaginatedItemsBasicItemExtBasicDto = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	items?: Array<ItemExtBasicDto>;
};

export type PaginatedMessages = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	messages?: Array<MessageDto>;
};

export type PaginatedPropertyTypes = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	propertyTypes?: Array<PropertyTypeDto>;
};

export type PaginatedPublications = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	publications?: Array<PublicationDto>;
};

export type PaginatedSearchActor = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	q?: string;
	actors?: Array<SearchActor>;
};

export type PaginatedSearchCollection = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	q?: string;
	collections?: Array<SearchCollection>;
};

export type PaginatedSearchConcepts = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	q?: string;
	concepts?: Array<SearchConcept>;
	types?: Record<string, CountedPropertyType>;
	facets?: Record<string, Record<string, CheckedCount>>;
};

export type PaginatedSearchItems = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	q?: string;
	order?: Array<"score" | "label" | "modified-on">;
	items?: Array<SearchItem>;
	categories?: Record<string, LabeledCheckedCount>;
	facets?: Record<string, Record<string, CheckedCount>>;
};

export type PaginatedSources = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	sources?: Array<SourceDto>;
};

export type PaginatedTools = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	tools?: Array<ToolDto>;
};

export type PaginatedTrainingMaterials = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	trainingMaterials?: Array<TrainingMaterialDto>;
};

export type PaginatedUsers = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	users?: Array<UserDto>;
};

export type PaginatedVocabularies = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	vocabularies?: Array<VocabularyBasicDto>;
};

export type PaginatedWorkflows = {
	/**
	 * @format int64
	 */
	hits?: number;
	/**
	 * @format int32
	 */
	count?: number;
	/**
	 * @format int32
	 */
	page?: number;
	/**
	 * @format int32
	 */
	perpage?: number;
	/**
	 * @format int32
	 */
	pages?: number;
	workflows?: Array<WorkflowDto>;
};

export type PartOf = {
	local_identifier?: string;
	entity_type?: string;
	/**
	 * @format int64
	 */
	total_items?: number;
	first_page?: PageInfo;
	last_page?: PageInfo;
};

export type PropertyCore = {
	type: PropertyTypeId;
	value?: string;
	concept?: ConceptId;
};

export type PropertyDto = {
	type?: PropertyTypeDto;
	value?: string;
	concept?: ConceptBasicDto;
};

/**
 * Created property type
 */
export type PropertyTypeCore = {
	code: string;
	label?: string;
	type?: "concept" | "string" | "url" | "int" | "float" | "date" | "boolean";
	groupName?: string;
	hidden?: boolean;
	/**
	 * @format int32
	 */
	ord?: number;
	allowedVocabularies?: Array<string>;
};

export type PropertyTypeDto = {
	code?: string;
	label?: string;
	type?: "concept" | "string" | "url" | "int" | "float" | "date" | "boolean";
	groupName?: string;
	hidden?: boolean;
	/**
	 * @format int32
	 */
	ord?: number;
	allowedVocabularies?: Array<VocabularyBasicDto>;
};

export type PropertyTypeId = {
	code?: string;
};

export type PropertyTypeReorder = {
	code: string;
	/**
	 * @format int32
	 */
	ord?: number;
};

/**
 * Reordered property type
 */
export type PropertyTypesReordering = {
	shifts: Array<PropertyTypeReorder>;
};

/**
 * Publication patch
 */
export type PublicationCore = {
	label: string;
	version?: string;
	description?: string;
	contributors?: Array<ItemContributorId>;
	externalIds?: Array<ItemExternalIdCore>;
	properties?: Array<PropertyCore>;
	relatedItems?: Array<RelatedItemCore>;
	media?: Array<ItemMediaCore>;
	thumbnail?: ItemMediaCore;
	accessibleAt?: Array<string>;
	source?: SourceId;
	sourceItemId?: string;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

export type PublicationDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

export type RelatedConceptCore = {
	code?: string;
	vocabulary?: VocabularyId;
	uri?: string;
	relation?: ConceptRelationId;
};

export type RelatedConceptDto = {
	code?: string;
	vocabulary?: VocabularyBasicDto;
	label?: string;
	notation?: string;
	definition?: string;
	uri?: string;
	relation?: ConceptRelationDto;
	candidate?: boolean;
};

export type RelatedItemCore = {
	persistentId: string;
	relation?: ItemRelationId;
};

export type RelatedItemDto = {
	/**
	 * @format int64
	 */
	id?: number;
	persistentId?: string;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	description?: string;
	relation?: ItemRelationDto;
};

export type SearchActor = {
	/**
	 * @format int64
	 */
	id?: number;
	name?: string;
	externalIds?: Array<ActorExternalIdDto>;
	website?: string;
	email?: string;
	affiliations?: Array<{
		/**
		 * @format int64
		 */
		id?: number;
		name?: string;
		externalIds?: Array<ActorExternalIdDto>;
		website?: string;
		email?: string;
		affiliations?: Array<unknown>;
		items?: Array<ItemBasicDto>;
	}>;
};

export type SearchCollection = {
	/**
	 * @format int64
	 */
	id?: number;
	title?: string;
	description?: string;
	visible?: string;
	/**
	 * @format int32
	 */
	itemsCount?: number;
	/**
	 * @format date-time
	 */
	createdAt?: string;
	/**
	 * @format date-time
	 */
	updatedAt?: string;
};

export type SearchConcept = {
	code?: string;
	vocabulary?: VocabularyId;
	label?: string;
	notation?: string;
	definition?: string;
	uri?: string;
	types?: Array<PropertyTypeId>;
	candidate?: boolean;
};

export type SearchItem = {
	/**
	 * @format int64
	 */
	id?: number;
	persistentId?: string;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	lastInfoUpdate?: string;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	owner?: string;
	accessibleAt?: Array<string>;
	thumbnailId?: string;
	sources?: Array<SourceDto>;
};

export type SourceBasicDto = {
	/**
	 * @format int64
	 */
	id?: number;
	label?: string;
	url?: string;
	urlTemplate?: string;
};

/**
 * Created source
 */
export type SourceCore = {
	label: string;
	url: string;
	urlTemplate: string;
};

export type SourceDto = {
	/**
	 * @format int64
	 */
	id?: number;
	label?: string;
	url?: string;
	urlTemplate?: string;
	/**
	 * @format date-time
	 */
	lastHarvestedDate?: string;
};

export type SourceId = {
	/**
	 * @format int64
	 */
	id?: number;
};

/**
 * Updated step
 */
export type StepCore = {
	label: string;
	version?: string;
	description?: string;
	contributors?: Array<ItemContributorId>;
	externalIds?: Array<ItemExternalIdCore>;
	properties?: Array<PropertyCore>;
	relatedItems?: Array<RelatedItemCore>;
	media?: Array<ItemMediaCore>;
	thumbnail?: ItemMediaCore;
	accessibleAt?: Array<string>;
	source?: SourceId;
	sourceItemId?: string;
	/**
	 * @format int32
	 */
	stepNo?: number;
};

export type StepDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
};

export type StreamingResponseBody = unknown;

export type SuggestedObject = {
	phrase?: string;
	persistentId?: string;
};

export type SuggestedSearchPhrases = {
	phrase?: string;
	suggestions?: Array<SuggestedObject>;
};

/**
 * Tool patch
 */
export type ToolCore = {
	label: string;
	version?: string;
	description?: string;
	contributors?: Array<ItemContributorId>;
	externalIds?: Array<ItemExternalIdCore>;
	properties?: Array<PropertyCore>;
	relatedItems?: Array<RelatedItemCore>;
	media?: Array<ItemMediaCore>;
	thumbnail?: ItemMediaCore;
	accessibleAt?: Array<string>;
	source?: SourceId;
	sourceItemId?: string;
};

export type ToolDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
};

/**
 * Training material patch
 */
export type TrainingMaterialCore = {
	label: string;
	version?: string;
	description?: string;
	contributors?: Array<ItemContributorId>;
	externalIds?: Array<ItemExternalIdCore>;
	properties?: Array<PropertyCore>;
	relatedItems?: Array<RelatedItemCore>;
	media?: Array<ItemMediaCore>;
	thumbnail?: ItemMediaCore;
	accessibleAt?: Array<string>;
	source?: SourceId;
	sourceItemId?: string;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

export type TrainingMaterialDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
	/**
	 * @format date-time
	 */
	dateCreated?: string;
	/**
	 * @format date-time
	 */
	dateLastUpdated?: string;
};

/**
 * Created user
 */
export type UserCore = {
	username: string;
	displayName?: string;
	password: string;
	role?: "contributor" | "system-contributor" | "moderator" | "system-moderator" | "administrator";
	email: string;
};

/**
 * Update user display name
 */
export type UserDisplayNameCore = {
	displayName?: string;
};

export type UserDto = {
	/**
	 * @format int64
	 */
	id?: number;
	username?: string;
	displayName?: string;
	status?: "during-registration" | "enabled" | "locked";
	/**
	 * @format date-time
	 */
	registrationDate?: string;
	role?: "contributor" | "system-contributor" | "moderator" | "system-moderator" | "administrator";
	email?: string;
	config?: boolean;
};

export type VocabularyBasicDto = {
	code?: string;
	scheme?: string;
	namespace?: string;
	label?: string;
	accessibleAt?: string;
	closed?: boolean;
};

export type VocabularyDto = {
	code?: string;
	scheme?: string;
	namespace?: string;
	label?: string;
	accessibleAt?: string;
	closed?: boolean;
	description?: string;
	conceptResults?: PaginatedConcepts;
};

export type VocabularyId = {
	code?: string;
};

/**
 * Workflow patch
 */
export type WorkflowCore = {
	label: string;
	version?: string;
	description?: string;
	contributors?: Array<ItemContributorId>;
	externalIds?: Array<ItemExternalIdCore>;
	properties?: Array<PropertyCore>;
	relatedItems?: Array<RelatedItemCore>;
	media?: Array<ItemMediaCore>;
	thumbnail?: ItemMediaCore;
	accessibleAt?: Array<string>;
	source?: SourceId;
	sourceItemId?: string;
};

export type WorkflowDto = {
	/**
	 * @format int64
	 */
	id?: number;
	category?:
		| "tool-or-service"
		| "training-material"
		| "publication"
		| "dataset"
		| "workflow"
		| "step";
	label?: string;
	version?: string;
	persistentId?: string;
	/**
	 * @format date-time
	 */
	lastInfoUpdate?: string;
	status?: "draft" | "ingested" | "suggested" | "approved" | "disapproved" | "deprecated";
	informationContributor?: UserDto;
	description?: string;
	contributors?: Array<ItemContributorDto>;
	properties?: Array<PropertyDto>;
	externalIds?: Array<ItemExternalIdDto>;
	accessibleAt?: Array<string>;
	source?: SourceBasicDto;
	sourceItemId?: string;
	relatedItems?: Array<RelatedItemDto>;
	media?: Array<ItemMediaDto>;
	thumbnail?: ItemMediaDto;
	composedOf?: Array<StepDto>;
	flags?: Array<"HANDLE_TO_BE_ISSUED">;
};

export interface Operations {
	/**
	 * `POST /api/collections/{collectionId}/suggestions`
	 *
	 * Add suggestion to given collection
	 */
	addCollectionSuggestions: {
		method: "post";
		path: "/api/collections/{collectionId}/suggestions";
		parameters: {
			path: {
				collectionId: number;
			};
		};
		requestBody: { "application/json": CollectionSuggestionCreationDto };
		responses: {
			"200": never;
		};
	};
	/**
	 * `GET /api/item-search/autocomplete`
	 *
	 * Autocomplete for items search.
	 */
	autocompleteItems: {
		method: "get";
		path: "/api/item-search/autocomplete";
		parameters: {
			query: {
				q: string;
				category?:
					| "tool-or-service"
					| "training-material"
					| "publication"
					| "dataset"
					| "workflow"
					| "step";
			};
		};
		responses: {
			"200": { "application/json": SuggestedSearchPhrases };
		};
	};
	/**
	 * `POST /api/collections/{collectionId}/suggestions/{suggestionId}`
	 *
	 * Change the suggestion status for given collection
	 */
	changeCollectionSuggestionStatus: {
		method: "post";
		path: "/api/collections/{collectionId}/suggestions/{suggestionId}";
		parameters: {
			path: {
				collectionId: number;
				suggestionId: number;
			};
		};
		requestBody: { "application/json": CollectionSuggestionStatusActionDto };
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/vocabularies/{code}/close`
	 *
	 * Close the given vocabulary to new concepts
	 */
	closeVocabulary: {
		method: "put";
		path: "/api/vocabularies/{code}/close";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": { "application/json": VocabularyBasicDto };
		};
	};
	/**
	 * `PUT /api/vocabularies/{vocabulary-code}/concepts/{code}/commit`
	 *
	 * Commit concept for given vocabulary code and concept code
	 */
	commitConcept: {
		method: "put";
		path: "/api/vocabularies/{vocabulary-code}/concepts/{code}/commit";
		parameters: {
			path: {
				"vocabulary-code": string;
				code: string;
			};
		};
		responses: {
			"200": { "application/json": ConceptDto };
		};
	};
	/**
	 * `POST /api/media/upload/complete/{mediaId}`
	 *
	 * Complete uploading chunks for media file
	 */
	completeMediaUpload: {
		method: "post";
		path: "/api/media/upload/complete/{mediaId}";
		parameters: {
			path: {
				mediaId: string;
			};
			query: {
				filename?: string;
			};
		};
		responses: {
			"200": { "application/json": MediaDetails };
		};
	};
	/**
	 * `POST /api/actors`
	 */
	createActor: {
		method: "post";
		path: "/api/actors";
		parameters: {};
		requestBody: { "application/json": ActorCore };
		responses: {
			"200": { "application/json": ActorDto };
		};
	};
	/**
	 * `POST /api/actor-roles`
	 */
	createActorRole: {
		method: "post";
		path: "/api/actor-roles";
		parameters: {};
		requestBody: { "application/json": ActorRoleCore };
		responses: {
			"200": { "application/json": ActorRoleDto };
		};
	};
	/**
	 * `POST /api/actor-sources`
	 */
	createActorSource: {
		method: "post";
		path: "/api/actor-sources";
		parameters: {};
		requestBody: { "application/json": ActorSourceCore };
		responses: {
			"200": { "application/json": ActorSourceDto };
		};
	};
	/**
	 * `POST /api/collections`
	 *
	 * Creating collection
	 */
	createCollection: {
		method: "post";
		path: "/api/collections";
		parameters: {};
		requestBody: { "application/json": CollectionCreationDto };
		responses: {
			"200": { "application/json": CollectionDto };
		};
	};
	/**
	 * `POST /api/vocabularies/{vocabulary-code}/concepts`
	 *
	 * Create concept for given vocabulary code
	 */
	createConcept: {
		method: "post";
		path: "/api/vocabularies/{vocabulary-code}/concepts";
		parameters: {
			path: {
				"vocabulary-code": string;
			};
			query: {
				/**
				 * @default true
				 */
				candidate?: boolean;
			};
		};
		requestBody: { "application/json": ConceptCore };
		responses: {
			"200": { "application/json": ConceptDto };
		};
	};
	/**
	 * `POST /api/datasets`
	 *
	 * Creating dataset
	 */
	createDataset: {
		method: "post";
		path: "/api/datasets";
		parameters: {
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": DatasetCore };
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `POST /api/items/{itemId}/comments`
	 *
	 * Create comment for given itemId
	 */
	createItemComment: {
		method: "post";
		path: "/api/items/{itemId}/comments";
		parameters: {
			path: {
				itemId: string;
			};
		};
		requestBody: { "application/json": ItemCommentCore };
		responses: {
			"200": { "application/json": ItemCommentDto };
		};
	};
	/**
	 * `POST /api/items-relations/{subjectId}/{objectId}`
	 *
	 * Create an instance of relation between items specified by subject id and object id
	 */
	createItemRelatedItem: {
		method: "post";
		path: "/api/items-relations/{subjectId}/{objectId}";
		parameters: {
			path: {
				subjectId: string;
				objectId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": ItemRelationId };
		responses: {
			"200": { "application/json": ItemRelatedItemDto };
		};
	};
	/**
	 * `POST /api/items-relations`
	 *
	 * Create new type of relation between items
	 */
	createItemRelation: {
		method: "post";
		path: "/api/items-relations";
		parameters: {};
		requestBody: { "application/json": ItemRelationCore };
		responses: {
			"200": { "application/json": ItemRelationDto };
		};
	};
	/**
	 * `POST /api/item-sources`
	 *
	 * Create item sources
	 */
	createItemSource: {
		method: "post";
		path: "/api/item-sources";
		parameters: {};
		requestBody: { "application/json": ItemSourceCore };
		responses: {
			"200": { "application/json": ItemSourceDto };
		};
	};
	/**
	 * `POST /api/media-sources`
	 *
	 * Creating media source
	 */
	createMediaSource: {
		method: "post";
		path: "/api/media-sources";
		parameters: {};
		requestBody: { "application/json": MediaSourceCore };
		responses: {
			"200": { "application/json": MediaSourceDto };
		};
	};
	/**
	 * `POST /api/property-types`
	 *
	 * Create property type
	 */
	createPropertyType: {
		method: "post";
		path: "/api/property-types";
		parameters: {};
		requestBody: { "application/json": PropertyTypeCore };
		responses: {
			"200": { "application/json": PropertyTypeDto };
		};
	};
	/**
	 * `POST /api/publications`
	 *
	 * Creating publication
	 */
	createPublication: {
		method: "post";
		path: "/api/publications";
		parameters: {
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": PublicationCore };
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `POST /api/sources`
	 */
	createSource: {
		method: "post";
		path: "/api/sources";
		parameters: {};
		requestBody: { "application/json": SourceCore };
		responses: {
			"200": { "application/json": SourceDto };
		};
	};
	/**
	 * `POST /api/workflows/{persistentId}/steps`
	 *
	 * Creating step for given persistentId and workflow persistentId
	 */
	createStep: {
		method: "post";
		path: "/api/workflows/{persistentId}/steps";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": StepCore };
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `POST /api/workflows/{persistentId}/steps/{stepPersistentId}/steps`
	 *
	 * Creating substep for given persistentId and workflow persistentId
	 */
	createSubstep: {
		method: "post";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/steps";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": StepCore };
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `POST /api/tools-services`
	 *
	 * Creating tool
	 */
	createTool: {
		method: "post";
		path: "/api/tools-services";
		parameters: {
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": ToolCore };
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `POST /api/training-materials`
	 *
	 * Creating training material
	 */
	createTrainingMaterial: {
		method: "post";
		path: "/api/training-materials";
		parameters: {
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": TrainingMaterialCore };
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `POST /api/users`
	 *
	 * Create new user
	 */
	createUser: {
		method: "post";
		path: "/api/users";
		parameters: {};
		requestBody: { "application/json": UserCore };
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `POST /api/vocabularies`
	 *
	 * Create vocabulary from file
	 */
	createVocabulary: {
		method: "post";
		path: "/api/vocabularies";
		parameters: {
			query: {
				/**
				 * @default false
				 */
				closed?: boolean;
			};
		};
		requestBody?: {
			"multipart/form-data": {
				/**
				 * @format binary
				 */
				ttl: Blob;
			};
		};
		responses: {
			"200": { "application/json": VocabularyBasicDto };
		};
	};
	/**
	 * `POST /api/workflows`
	 *
	 * Creating workflow
	 */
	createWorkflow: {
		method: "post";
		path: "/api/workflows";
		parameters: {
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		requestBody: { "application/json": WorkflowCore };
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `DELETE /api/actors/{id}`
	 *
	 * Delete actor by given id. Force delete can be used by administrators only.
	 */
	deleteActor: {
		method: "delete";
		path: "/api/actors/{id}";
		parameters: {
			path: {
				id: number;
			};
			query: {
				/**
				 * @default false
				 */
				force?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/actor-roles/{roleCode}`
	 *
	 * Delete actor role by given role code
	 */
	deleteActorRole: {
		method: "delete";
		path: "/api/actor-roles/{roleCode}";
		parameters: {
			path: {
				roleCode: string;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/actor-sources/{sourceCode}`
	 *
	 * Delete actor sources by source code
	 */
	deleteActorSource: {
		method: "delete";
		path: "/api/actor-sources/{sourceCode}";
		parameters: {
			path: {
				sourceCode: string;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/collections/{collectionId}`
	 *
	 * Remove collection
	 */
	deleteCollection: {
		method: "delete";
		path: "/api/collections/{collectionId}";
		parameters: {
			path: {
				collectionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/vocabularies/{vocabulary-code}/concepts/{code}`
	 *
	 * Delete concept for given vocabulary code and concept code
	 */
	deleteConcept: {
		method: "delete";
		path: "/api/vocabularies/{vocabulary-code}/concepts/{code}";
		parameters: {
			path: {
				"vocabulary-code": string;
				code: string;
			};
			query: {
				/**
				 * @default false
				 */
				force?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/datasets/{persistentId}`
	 *
	 * Delete dataset by its persistentId
	 */
	deleteDataset: {
		method: "delete";
		path: "/api/datasets/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/datasets/{persistentId}/versions/{versionId}`
	 *
	 * Delete dataset by its persistentId and versionId
	 */
	deleteDatasetVersion: {
		method: "delete";
		path: "/api/datasets/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/items/{itemId}/comments/{id}`
	 *
	 * Delete comment for given comment id and itemId
	 */
	deleteItemComment: {
		method: "delete";
		path: "/api/items/{itemId}/comments/{id}";
		parameters: {
			path: {
				itemId: string;
				id: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/items-relations/{subjectId}/{objectId}`
	 *
	 * Delete an instance of relation between items specified by subject id and object id
	 */
	deleteItemRelatedItem: {
		method: "delete";
		path: "/api/items-relations/{subjectId}/{objectId}";
		parameters: {
			path: {
				subjectId: string;
				objectId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/items-relations/{code}`
	 *
	 * Delete a type of relation between items by its code
	 */
	deleteItemRelation: {
		method: "delete";
		path: "/api/items-relations/{code}";
		parameters: {
			path: {
				code: string;
			};
			query: {
				/**
				 * @default false
				 */
				force?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/item-sources/{sourceCode}`
	 *
	 * Delete item sources for given source code
	 */
	deleteItemSource: {
		method: "delete";
		path: "/api/item-sources/{sourceCode}";
		parameters: {
			path: {
				sourceCode: string;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/media-sources/{code}`
	 *
	 * Deleting media source for given media source code
	 */
	deleteMediaSource: {
		method: "delete";
		path: "/api/media-sources/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/property-types/{code}`
	 *
	 * Delete property type by code
	 */
	deletePropertyType: {
		method: "delete";
		path: "/api/property-types/{code}";
		parameters: {
			path: {
				code: string;
			};
			query: {
				/**
				 * @default false
				 */
				force?: boolean;
			};
		};
		responses: {
			"200": { "*/*": PropertyTypeDto };
		};
	};
	/**
	 * `DELETE /api/publications/{persistentId}`
	 *
	 * Delete publication by its persistentId
	 */
	deletePublication: {
		method: "delete";
		path: "/api/publications/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/publications/{persistentId}/versions/{versionId}`
	 *
	 * Delete publication by its persistentId and versionId
	 */
	deletePublicationVersion: {
		method: "delete";
		path: "/api/publications/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/sources/{id}`
	 */
	deleteSource: {
		method: "delete";
		path: "/api/sources/{id}";
		parameters: {
			path: {
				id: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/workflows/{persistentId}/steps/{stepPersistentId}`
	 *
	 * Delete step by its persistentId and workflow persistentId
	 */
	deleteStep: {
		method: "delete";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}`
	 *
	 * Delete step by its persistentId, versionId and workflow persistentId
	 */
	deleteStepVersion: {
		method: "delete";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
				stepVersionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/tools-services/{persistentId}`
	 *
	 * Delete tool by its persistentId
	 */
	deleteTool: {
		method: "delete";
		path: "/api/tools-services/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/tools-services/{persistentId}/versions/{versionId}`
	 *
	 * Delete tool by its persistentId and versionId
	 */
	deleteToolVersion: {
		method: "delete";
		path: "/api/tools-services/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/training-materials/{persistentId}`
	 *
	 * Delete training material by its persistentId
	 */
	deleteTrainingMaterial: {
		method: "delete";
		path: "/api/training-materials/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/training-materials/{persistentId}/versions/{versionId}`
	 *
	 * Delete training material by its persistentId and versionId
	 */
	deleteTrainingMaterialVersion: {
		method: "delete";
		path: "/api/training-materials/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/vocabularies/{code}`
	 *
	 * Delete vocabulary for given code
	 */
	deleteVocabulary: {
		method: "delete";
		path: "/api/vocabularies/{code}";
		parameters: {
			path: {
				code: string;
			};
			query: {
				/**
				 * @default false
				 */
				force?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/workflows/{persistentId}`
	 *
	 * Delete workflow by its persistentId
	 */
	deleteWorkflow: {
		method: "delete";
		path: "/api/workflows/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `DELETE /api/workflows/{persistentId}/versions/{versionId}`
	 *
	 * Delete workflow by its persistentId and versionId
	 */
	deleteWorkflowVersion: {
		method: "delete";
		path: "/api/workflows/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `GET /api/vocabularies/{code}/export`
	 *
	 * Get vocabulary for given code in SKOS TURTLE format
	 */
	exportVocabulary: {
		method: "get";
		path: "/api/vocabularies/{code}/export";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": { "text/turtle;charset=UTF-8": StreamingResponseBody };
		};
	};
	/**
	 * `GET /api/actors/{id}`
	 *
	 * Get actor given by id with optional list of items that actor contributes to
	 */
	getActor: {
		method: "get";
		path: "/api/actors/{id}";
		parameters: {
			path: {
				id: number;
			};
			query: {
				/**
				 * @default false
				 */
				items?: boolean;
			};
		};
		responses: {
			"200": { "application/json": ActorDto };
		};
	};
	/**
	 * `GET /api/actors/{id}/history`
	 *
	 * History of actor
	 */
	getActorHistory: {
		method: "get";
		path: "/api/actors/{id}/history";
		parameters: {
			path: {
				id: number;
			};
		};
		responses: {
			"200": { "application/json": Array<ActorHistoryDto> };
		};
	};
	/**
	 * `GET /api/actor-roles/{roleCode}`
	 *
	 * Get actor role by role code
	 */
	getActorRole: {
		method: "get";
		path: "/api/actor-roles/{roleCode}";
		parameters: {
			path: {
				roleCode: string;
			};
		};
		responses: {
			"200": { "application/json": ActorRoleDto };
		};
	};
	/**
	 * `GET /api/actors`
	 *
	 * Get list of actors in pages
	 */
	getActors: {
		method: "get";
		path: "/api/actors";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedActors };
		};
	};
	/**
	 * `GET /api/actor-sources/{sourceCode}`
	 *
	 * Retrieve single actor sources by source code
	 */
	getActorSource: {
		method: "get";
		path: "/api/actor-sources/{sourceCode}";
		parameters: {
			path: {
				sourceCode: string;
			};
		};
		responses: {
			"200": { "application/json": ActorSourceDto };
		};
	};
	/**
	 * `GET /api/actor-roles`
	 *
	 * Get all roles of actor
	 */
	getAllActorRoles: {
		method: "get";
		path: "/api/actor-roles";
		parameters: {};
		responses: {
			"200": { "application/json": Array<ActorRoleDto> };
		};
	};
	/**
	 * `GET /api/actor-sources`
	 *
	 * Retrieve list of all actor sources
	 */
	getAllActorSources: {
		method: "get";
		path: "/api/actor-sources";
		parameters: {};
		responses: {
			"200": { "application/json": Array<ActorSourceDto> };
		};
	};
	/**
	 * `GET /api/concept-relations`
	 *
	 * Get list of all concepts relations
	 */
	getAllConceptRelations: {
		method: "get";
		path: "/api/concept-relations";
		parameters: {};
		responses: {
			"200": { "application/json": Array<ConceptRelationDto> };
		};
	};
	/**
	 * `GET /api/item-sources`
	 *
	 * Get list of all item sources
	 */
	getAllItemSources: {
		method: "get";
		path: "/api/item-sources";
		parameters: {};
		responses: {
			"200": { "application/json": Array<ItemSourceDto> };
		};
	};
	/**
	 * `GET /api/media-sources`
	 *
	 * Getting list of all media sources
	 */
	getAllMediaSources: {
		method: "get";
		path: "/api/media-sources";
		parameters: {};
		responses: {
			"200": { "application/json": Array<MediaSourceDto> };
		};
	};
	/**
	 * `GET /api/collections/{id}`
	 *
	 * Get single collection by its id
	 */
	getCollection: {
		method: "get";
		path: "/api/collections/{id}";
		parameters: {
			path: {
				id: number;
			};
			query: {
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": CollectionDto };
		};
	};
	/**
	 * `GET /api/collections`
	 *
	 * Get all collections in pages
	 */
	getCollections: {
		method: "get";
		path: "/api/collections";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default "PUBLIC"
				 */
				readMode?: "PRIVATE" | "PUBLIC" | "OWNED_BY_CALLER";
			};
		};
		responses: {
			"200": { "application/json": PaginatedCollections };
		};
	};
	/**
	 * `GET /api/items/{itemId}/comments`
	 *
	 * Get all comments for given item
	 */
	getComments: {
		method: "get";
		path: "/api/items/{itemId}/comments";
		parameters: {
			path: {
				itemId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemCommentDto> };
		};
	};
	/**
	 * `GET /api/vocabularies/{vocabulary-code}/concepts/{code}`
	 *
	 * Get concept for given vocabulary code and concept code
	 */
	getConcept: {
		method: "get";
		path: "/api/vocabularies/{vocabulary-code}/concepts/{code}";
		parameters: {
			path: {
				"vocabulary-code": string;
				code: string;
			};
		};
		responses: {
			"200": { "application/json": ConceptDto };
		};
	};
	/**
	 * `GET /api/contributed-items`
	 *
	 * Get all contributed-items available in pages
	 */
	getContributedItems: {
		method: "get";
		path: "/api/contributed-items";
		parameters: {
			query: {
				order?: "label" | "modified-on";
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedItemsBasicItemExtBasicDto };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}`
	 *
	 * Get single tool by its persistentId
	 */
	getDataset: {
		method: "get";
		path: "/api/tools-services/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
				/**
				 * @default false
				 */
				redirect?: boolean;
			};
		};
		responses: {
			"200": { "application/ld+json": JsonLdDocument; "application/json": ToolDto };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}`
	 *
	 * Get single publication by its persistentId
	 */
	getDataset_1: {
		method: "get";
		path: "/api/publications/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
				/**
				 * @default false
				 */
				redirect?: boolean;
			};
		};
		responses: {
			"200": { "application/ld+json": JsonLdDocument; "application/json": PublicationDto };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}`
	 *
	 * Get single dataset by its persistentId
	 */
	getDataset_2: {
		method: "get";
		path: "/api/datasets/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
				/**
				 * @default false
				 */
				redirect?: boolean;
			};
		};
		responses: {
			"200": { "application/ld+json": JsonLdDocument; "application/json": DatasetDto };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/diff`
	 *
	 * Getting differences between dataset and target version of item, ('unaltered' string response means for the single field that remained unchanged)
	 */
	getDatasetAndVersionedItemDifferences: {
		method: "get";
		path: "/api/datasets/{persistentId}/diff";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/history`
	 *
	 * Retrieving history of dataset by its persistentId
	 */
	getDatasetHistory: {
		method: "get";
		path: "/api/datasets/{persistentId}/history";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemExtBasicDto> };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/information-contributors`
	 *
	 * Retrieving list of information-contributors across the whole history of dataset by its persistentId
	 */
	getDatasetInformationContributors: {
		method: "get";
		path: "/api/datasets/{persistentId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/merge`
	 *
	 * Getting body of merged version of dataset
	 */
	getDatasetMerge: {
		method: "get";
		path: "/api/datasets/{persistentId}/merge";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `GET /api/datasets`
	 *
	 * Retrieve all datasets in pages
	 */
	getDatasets: {
		method: "get";
		path: "/api/datasets";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": PaginatedDatasets };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/sources`
	 *
	 * Getting list of sources of dataset by its persistentId
	 */
	getDatasetSources: {
		method: "get";
		path: "/api/datasets/{persistentId}/sources";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<SourceDto> };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/versions/{versionId}`
	 *
	 * Get dataset selected version by its persistentId and versionId
	 */
	getDatasetVersion: {
		method: "get";
		path: "/api/datasets/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/versions/{versionId}/information-contributors`
	 *
	 * Retrieving list of information-contributors to the selected version of dataset by its persistentId and versionId
	 */
	getDatasetVersionInformationContributors: {
		method: "get";
		path: "/api/datasets/{persistentId}/versions/{versionId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/deleted-items`
	 *
	 * Get all deleted-items available in pages
	 */
	getDeletedItems: {
		method: "get";
		path: "/api/deleted-items";
		parameters: {
			query: {
				order?: "label" | "modified-on";
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedItemsBasicItemBasicDto };
		};
	};
	/**
	 * `GET /api/items-categories`
	 *
	 * List item categories
	 */
	getItemCategories: {
		method: "get";
		path: "/api/items-categories";
		parameters: {};
		responses: {
			"200": { "application/json": Record<string, string> };
		};
	};
	/**
	 * `GET /api/items-relations/{code}`
	 *
	 * Get single type of relation between items by its code
	 */
	getItemRelation: {
		method: "get";
		path: "/api/items-relations/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": { "application/json": ItemRelationDto };
		};
	};
	/**
	 * `GET /api/items-relations`
	 *
	 * Retrieve all types of relations between items
	 */
	getItemRelations: {
		method: "get";
		path: "/api/items-relations";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedItemRelation };
		};
	};
	/**
	 * `GET /api/sources/{sourceId}/items`
	 *
	 * Get list of items for given source
	 */
	getItemsForSource: {
		method: "get";
		path: "/api/sources/{sourceId}/items";
		parameters: {
			path: {
				sourceId: number;
			};
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedItemsBasicItemBasicDto };
		};
	};
	/**
	 * `GET /api/sources/{sourceId}/items/{sourceItemId}`
	 *
	 * Get list of items for given source and id of an item in this source
	 */
	getItemsForSourceAndSourceItemId: {
		method: "get";
		path: "/api/sources/{sourceId}/items/{sourceItemId}";
		parameters: {
			path: {
				sourceId: number;
				sourceItemId: string;
			};
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedItemsBasicItemBasicDto };
		};
	};
	/**
	 * `GET /api/item-sources/{sourceCode}`
	 *
	 * Get item sources for given source code
	 */
	getItemSource: {
		method: "get";
		path: "/api/item-sources/{sourceCode}";
		parameters: {
			path: {
				sourceCode: string;
			};
		};
		responses: {
			"200": { "application/json": ItemSourceDto };
		};
	};
	/**
	 * `GET /api/items/{itemId}/last-comments`
	 *
	 * Get last updated comment of item
	 */
	getLastComments: {
		method: "get";
		path: "/api/items/{itemId}/last-comments";
		parameters: {
			path: {
				itemId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemCommentDto> };
		};
	};
	/**
	 * `GET /api/auth/me`
	 */
	getLoggedInUser: {
		method: "get";
		path: "/api/auth/me";
		parameters: {};
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `GET /api/media/download/{mediaId}`
	 *
	 * Download media for given media id
	 */
	getMediaFile: {
		method: "get";
		path: "/api/media/download/{mediaId}";
		parameters: {
			path: {
				mediaId: string;
			};
		};
		responses: {
			"200": { "application/octet-stream": Blob };
		};
	};
	/**
	 * `GET /api/media/info/{mediaId}`
	 *
	 * Get information about given media id
	 */
	getMediaInfo: {
		method: "get";
		path: "/api/media/info/{mediaId}";
		parameters: {
			path: {
				mediaId: string;
			};
		};
		responses: {
			"200": { "application/json": MediaDetails };
		};
	};
	/**
	 * `GET /api/media-sources/{code}`
	 *
	 * Getting single media source for given media source code
	 */
	getMediaSource: {
		method: "get";
		path: "/api/media-sources/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": { "application/json": MediaSourceDto };
		};
	};
	/**
	 * `GET /api/media/thumbnail/{mediaId}`
	 *
	 * Get thumbnail for given media id
	 */
	getMediaThumbnail: {
		method: "get";
		path: "/api/media/thumbnail/{mediaId}";
		parameters: {
			path: {
				mediaId: string;
			};
		};
		responses: {
			"200": { "application/octet-stream": Blob };
		};
	};
	/**
	 * `GET /api/draft-items`
	 *
	 * Get all draft-items available in pages
	 */
	getMyDraftItems: {
		method: "get";
		path: "/api/draft-items";
		parameters: {
			query: {
				order?: "label" | "modified-on";
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedItemsBasicItemBasicDto };
		};
	};
	/**
	 * `GET /skg/products/{identifier}`
	 *
	 * Get single tool or service by its persistentId in SKG format
	 */
	getProduct: {
		method: "get";
		path: "/skg/products/{identifier}";
		parameters: {
			path: {
				identifier: string;
			};
		};
		responses: {
			"200": { "application/ld+json": JsonLdDocument };
		};
	};
	/**
	 * `GET /skg/products`
	 *
	 * Get all tools or services by its persistentId in SKG format
	 */
	getProducts: {
		method: "get";
		path: "/skg/products";
		parameters: {
			query: {
				page?: number;
				page_size?: number;
			};
		};
		responses: {
			"200": { "application/ld+json": JsonLdDocument };
		};
	};
	/**
	 * `GET /api/property-types/{code}`
	 *
	 * Get property type by code
	 */
	getPropertyType: {
		method: "get";
		path: "/api/property-types/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": { "application/json": PropertyTypeDto };
		};
	};
	/**
	 * `GET /api/property-types`
	 *
	 * Get all property types in pages
	 */
	getPropertyTypes: {
		method: "get";
		path: "/api/property-types";
		parameters: {
			query: {
				q?: string;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedPropertyTypes };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/diff`
	 *
	 * Getting differences between publication and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getPublicationAndVersionedItemDifferences: {
		method: "get";
		path: "/api/publications/{persistentId}/diff";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/history`
	 *
	 * Retrieving history of publication by its persistentId
	 */
	getPublicationHistory: {
		method: "get";
		path: "/api/publications/{persistentId}/history";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemExtBasicDto> };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/information-contributors`
	 *
	 * Retrieving list of information-contributors across the whole history of publication by its persistentId
	 */
	getPublicationInformationContributors: {
		method: "get";
		path: "/api/publications/{persistentId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/merge`
	 *
	 * Getting body of merged version of publication
	 */
	getPublicationMerge: {
		method: "get";
		path: "/api/publications/{persistentId}/merge";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `GET /api/publications`
	 *
	 * Retrieve all publications in pages
	 */
	getPublications: {
		method: "get";
		path: "/api/publications";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": PaginatedPublications };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/sources`
	 *
	 * Getting list of sources of publication by its persistentId
	 */
	getPublicationSources: {
		method: "get";
		path: "/api/publications/{persistentId}/sources";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<SourceDto> };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/versions/{versionId}`
	 *
	 * Get publication selected version by its persistentId and versionId
	 */
	getPublicationVersion: {
		method: "get";
		path: "/api/publications/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/versions/{versionId}/information-contributors`
	 *
	 * Retrieving list of information-contributors to the selected version of publication by its persistentId and versionId
	 */
	getPublicationVersionInformationContributors: {
		method: "get";
		path: "/api/publications/{persistentId}/versions/{versionId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/sources/{id}`
	 */
	getSource: {
		method: "get";
		path: "/api/sources/{id}";
		parameters: {
			path: {
				id: number;
			};
		};
		responses: {
			"200": { "application/json": SourceDto };
		};
	};
	/**
	 * `GET /api/sources`
	 */
	getSources: {
		method: "get";
		path: "/api/sources";
		parameters: {
			query: {
				order?: "name" | "date";
				q?: string;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedSources };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}`
	 *
	 * Get single step by its persistentId and workflow persistentId
	 */
	getStep: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
				/**
				 * @default false
				 */
				redirect?: boolean;
			};
		};
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/diff`
	 *
	 * Getting differences between step and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getStepAndVersionedItemDifferences: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/diff";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/history`
	 *
	 * Retrieving history of step by its persistentId and workflow persistentId
	 */
	getStepHistory: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/history";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemExtBasicDto> };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/information-contributors`
	 *
	 * Retrieving list of information-contributors across the whole history of step by its persistentId and workflow persistentId
	 */
	getStepInformationContributors: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/merge`
	 *
	 * Getting body of merged version of step with its workflow persistentId
	 */
	getStepMerge: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/merge";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/sources`
	 *
	 * Getting list of sources of step by its persistentId and workflow persistentId
	 */
	getStepSources: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/sources";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<SourceDto> };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}`
	 *
	 * Get step selected version by its persistentId, versionId and workflow persistentId
	 */
	getStepVersion: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
				stepVersionId: number;
			};
		};
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}/information-contributors`
	 *
	 * Retrieving list of information-contributors to the selected version of step by its persistentId, versionId and workflow persistentId
	 */
	getStepVersionInformationContributors: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
				stepVersionId: number;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/diff`
	 *
	 * Getting differences between tool and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getToolAndVersionedItemDifferences: {
		method: "get";
		path: "/api/tools-services/{persistentId}/diff";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/history`
	 *
	 * Retrieving history of tool by its persistentId
	 */
	getToolHistory: {
		method: "get";
		path: "/api/tools-services/{persistentId}/history";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemExtBasicDto> };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/information-contributors`
	 *
	 * Retrieving list of information-contributors across the whole history of tool by its persistentId
	 */
	getToolInformationContributors: {
		method: "get";
		path: "/api/tools-services/{persistentId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/merge`
	 *
	 * Getting body of merged version of tool
	 */
	getToolMerge: {
		method: "get";
		path: "/api/tools-services/{persistentId}/merge";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `GET /api/tools-services`
	 *
	 * Retrieve all tools services in pages
	 */
	getTools: {
		method: "get";
		path: "/api/tools-services";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": PaginatedTools };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/sources`
	 *
	 * Getting list of sources of tool by its persistentId
	 */
	getToolSources: {
		method: "get";
		path: "/api/tools-services/{persistentId}/sources";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<SourceDto> };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/versions/{versionId}`
	 *
	 * Get tool selected version by its persistentId and versionId
	 */
	getToolVersion: {
		method: "get";
		path: "/api/tools-services/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/versions/{versionId}/information-contributors`
	 *
	 * Retrieving list of information-contributors to the selected version of tool by its persistentId and versionId
	 */
	getToolVersionInformationContributors: {
		method: "get";
		path: "/api/tools-services/{persistentId}/versions/{versionId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}`
	 *
	 * Get single training material by its persistentId
	 */
	getTrainingMaterial: {
		method: "get";
		path: "/api/training-materials/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
				/**
				 * @default false
				 */
				redirect?: boolean;
			};
		};
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/diff`
	 *
	 * Getting differences between training material and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getTrainingMaterialAndVersionedItemDifferences: {
		method: "get";
		path: "/api/training-materials/{persistentId}/diff";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/history`
	 *
	 * Retrieving history of training material by its persistentId
	 */
	getTrainingMaterialHistory: {
		method: "get";
		path: "/api/training-materials/{persistentId}/history";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemExtBasicDto> };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/information-contributors`
	 *
	 * Retrieving list of information-contributors across the whole history of training material by its persistentId
	 */
	getTrainingMaterialInformationContributors: {
		method: "get";
		path: "/api/training-materials/{persistentId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/merge`
	 *
	 * Getting body of merged version of training material
	 */
	getTrainingMaterialMerge: {
		method: "get";
		path: "/api/training-materials/{persistentId}/merge";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `GET /api/training-materials`
	 *
	 * Retrieve all training materials in pages
	 */
	getTrainingMaterials: {
		method: "get";
		path: "/api/training-materials";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": PaginatedTrainingMaterials };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/sources`
	 *
	 * Getting list of sources of training material by its persistentId
	 */
	getTrainingMaterialSources: {
		method: "get";
		path: "/api/training-materials/{persistentId}/sources";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<SourceDto> };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/versions/{versionId}`
	 *
	 * Get training material selected version by its persistentId and versionId
	 */
	getTrainingMaterialVersion: {
		method: "get";
		path: "/api/training-materials/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/versions/{versionId}/information-contributors`
	 *
	 * Retrieving list of information-contributors to the selected version of training material by its persistentId and versionId
	 */
	getTrainingMaterialVersionInformationContributors: {
		method: "get";
		path: "/api/training-materials/{persistentId}/versions/{versionId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/users/{id}`
	 *
	 * Get user by id
	 */
	getUser: {
		method: "get";
		path: "/api/users/{id}";
		parameters: {
			path: {
				id: number;
			};
		};
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `GET /api/inbox`
	 *
	 * Get user massages
	 */
	getUserMessages: {
		method: "get";
		path: "/api/inbox";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedMessages };
		};
	};
	/**
	 * `GET /api/users`
	 *
	 * Get all users in pages
	 */
	getUsers: {
		method: "get";
		path: "/api/users";
		parameters: {
			query: {
				order?: "username" | "date";
				q?: string;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedUsers };
		};
	};
	/**
	 * `GET /api/datasets/{persistentId}/versions/{versionId}/diff`
	 *
	 * Getting differences between target version of dataset and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getVersionedDatasetAndVersionedItemDifferences: {
		method: "get";
		path: "/api/datasets/{persistentId}/versions/{versionId}/diff";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/publications/{persistentId}/versions/{versionId}/diff`
	 *
	 * Getting differences between target version of publication and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getVersionedPublicationAndVersionedItemDifferences: {
		method: "get";
		path: "/api/publications/{persistentId}/versions/{versionId}/diff";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{versionId}/diff`
	 *
	 * Getting differences between target version of step and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getVersionedStepAndVersionedItemDifferences: {
		method: "get";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{versionId}/diff";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
				versionId: number;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/tools-services/{persistentId}/versions/{versionId}/diff`
	 *
	 * Getting differences between target version of tool and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getVersionedToolAndVersionedItemDifferences: {
		method: "get";
		path: "/api/tools-services/{persistentId}/versions/{versionId}/diff";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/training-materials/{persistentId}/versions/{versionId}/diff`
	 *
	 * Getting differences between target version of training material and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getVersionedTrainingMaterialAndVersionedItemDifferences: {
		method: "get";
		path: "/api/training-materials/{persistentId}/versions/{versionId}/diff";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/versions/{versionId}/diff`
	 *
	 * Getting differences between target version of workflow and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getVersionedWorkflowAndVersionedItemDifferences: {
		method: "get";
		path: "/api/workflows/{persistentId}/versions/{versionId}/diff";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/vocabularies`
	 *
	 * Get all vocabularies in pages
	 */
	getVocabularies: {
		method: "get";
		path: "/api/vocabularies";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedVocabularies };
		};
	};
	/**
	 * `GET /api/vocabularies/{code}`
	 *
	 * Get vocabulary for given code
	 */
	getVocabulary: {
		method: "get";
		path: "/api/vocabularies/{code}";
		parameters: {
			path: {
				code: string;
			};
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": VocabularyDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}`
	 *
	 * Get single workflow by its persistentId
	 */
	getWorkflow: {
		method: "get";
		path: "/api/workflows/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
				/**
				 * @default false
				 */
				redirect?: boolean;
			};
		};
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/diff`
	 *
	 * Getting differences between workflow and target version of item ('unaltered' string response means for the single field that remained unchanged)
	 */
	getWorkflowAndVersionedItemDifferences: {
		method: "get";
		path: "/api/workflows/{persistentId}/diff";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: string;
				otherVersionId?: number;
			};
		};
		responses: {
			"200": { "application/json": ItemsDifferencesDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/history`
	 *
	 * Retrieving history of workflow by its persistentId
	 */
	getWorkflowHistory: {
		method: "get";
		path: "/api/workflows/{persistentId}/history";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": Array<ItemExtBasicDto> };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/information-contributors`
	 *
	 * Retrieving list of information-contributors across the whole history of workflow by its persistentId
	 */
	getWorkflowInformationContributors: {
		method: "get";
		path: "/api/workflows/{persistentId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/merge`
	 *
	 * Getting body of merged version of workflow
	 */
	getWorkflowMerge: {
		method: "get";
		path: "/api/workflows/{persistentId}/merge";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `GET /api/workflows`
	 *
	 * Retrieve all workflows in pages
	 */
	getWorkflows: {
		method: "get";
		path: "/api/workflows";
		parameters: {
			query: {
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		responses: {
			"200": { "application/json": PaginatedWorkflows };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/sources`
	 *
	 * Getting list of sources of workflow by its persistentId
	 */
	getWorkflowSources: {
		method: "get";
		path: "/api/workflows/{persistentId}/sources";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": Array<SourceDto> };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/versions/{versionId}`
	 *
	 * Get workflow selected version by its persistentId and versionId
	 */
	getWorkflowVersion: {
		method: "get";
		path: "/api/workflows/{persistentId}/versions/{versionId}";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `GET /api/workflows/{persistentId}/versions/{versionId}/information-contributors`
	 *
	 * Retrieving list of information-contributors to the selected version of workflow by its persistentId and versionId
	 */
	getWorkflowVersionInformationContributors: {
		method: "get";
		path: "/api/workflows/{persistentId}/versions/{versionId}/information-contributors";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": Array<UserDto> };
		};
	};
	/**
	 * `GET /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle: {
		method: "get";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `POST /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle_1: {
		method: "post";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `PUT /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle_2: {
		method: "put";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `DELETE /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle_3: {
		method: "delete";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `PATCH /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle_4: {
		method: "patch";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `HEAD /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle_5: {
		method: "head";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `OPTIONS /api/oai-pmh/oai-pmh-repository.xml`
	 */
	handle_6: {
		method: "options";
		path: "/api/oai-pmh/oai-pmh-repository.xml";
		parameters: {
			query: {
				allRequestParams: MultiValueMapStringString;
			};
		};
		responses: {
			"200": { "application/xml": string };
		};
	};
	/**
	 * `POST /api/media/upload/import`
	 *
	 * Upload media via link (import)
	 */
	importMedia: {
		method: "post";
		path: "/api/media/upload/import";
		parameters: {};
		requestBody: { "application/json": MediaLocation };
		responses: {
			"200": { "application/json": MediaDetails };
		};
	};
	/**
	 * `POST /api/actors/{id}/merge`
	 *
	 * Merge of actors
	 */
	mergeActor: {
		method: "post";
		path: "/api/actors/{id}/merge";
		parameters: {
			path: {
				id: number;
			};
			query: {
				with: Array<number>;
			};
		};
		responses: {
			"200": { "application/json": ActorDto };
		};
	};
	/**
	 * `POST /api/vocabularies/{vocabulary-code}/concepts/{code}/merge`
	 *
	 * Merge concepts
	 */
	mergeConcepts: {
		method: "post";
		path: "/api/vocabularies/{vocabulary-code}/concepts/{code}/merge";
		parameters: {
			path: {
				"vocabulary-code": string;
				code: string;
			};
			query: {
				with: Array<string>;
			};
		};
		responses: {
			"200": { "*/*": ConceptDto };
		};
	};
	/**
	 * `POST /api/datasets/merge`
	 *
	 * Performing merge into dataset
	 */
	mergeDataset: {
		method: "post";
		path: "/api/datasets/merge";
		parameters: {
			query: {
				with: Array<string>;
			};
		};
		requestBody: { "application/json": DatasetCore };
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `POST /api/publications/merge`
	 *
	 * Performing merged into publication
	 */
	mergePublication: {
		method: "post";
		path: "/api/publications/merge";
		parameters: {
			query: {
				with: Array<string>;
			};
		};
		requestBody: { "application/json": PublicationCore };
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `POST /api/workflows/{persistentId}/steps/merge`
	 *
	 * Performing merge into step
	 */
	mergeStep: {
		method: "post";
		path: "/api/workflows/{persistentId}/steps/merge";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				with: Array<string>;
			};
		};
		requestBody: { "application/json": StepCore };
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `POST /api/tools-services/merge`
	 *
	 * Performing merge into tool
	 */
	mergeTool: {
		method: "post";
		path: "/api/tools-services/merge";
		parameters: {
			query: {
				with: Array<string>;
			};
		};
		requestBody: { "application/json": ToolCore };
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `POST /api/training-materials/merge`
	 *
	 * Performing merge into training material
	 */
	mergeTrainingMaterial: {
		method: "post";
		path: "/api/training-materials/merge";
		parameters: {
			query: {
				with: Array<string>;
			};
		};
		requestBody: { "application/json": TrainingMaterialCore };
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `POST /api/workflows/merge`
	 *
	 * Performing merge into workflow
	 */
	mergeWorkflow: {
		method: "post";
		path: "/api/workflows/merge";
		parameters: {
			query: {
				with: Array<string>;
			};
		};
		requestBody: { "application/json": WorkflowCore };
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `GET /oauth2/authorize/eosc`
	 *
	 * Sign into the system using oauth2
	 */
	oauth2: {
		method: "get";
		path: "/oauth2/authorize/eosc";
		parameters: {
			query: {
				"success-redirect-url": string;
				"failure-redirect-url": string;
				"registration-redirect-url": string;
			};
		};
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/vocabularies/{code}/open`
	 *
	 * Open the given vocabulary to new concepts
	 */
	openVocabulary: {
		method: "put";
		path: "/api/vocabularies/{code}/open";
		parameters: {
			path: {
				code: string;
			};
		};
		responses: {
			"200": { "application/json": VocabularyBasicDto };
		};
	};
	/**
	 * `PATCH /api/datasets/{persistentId}`
	 *
	 * Patch dataset for given persistentId
	 */
	patchDataset: {
		method: "patch";
		path: "/api/datasets/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": DatasetCore };
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `PATCH /api/publications/{persistentId}`
	 *
	 * Patch publication for given persistentId
	 */
	patchPublication: {
		method: "patch";
		path: "/api/publications/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": PublicationCore };
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `PATCH /api/workflows/{persistentId}/steps/{stepPersistentId}`
	 *
	 * Patch step for given persistentId and workflow persistentId
	 */
	patchStep: {
		method: "patch";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": StepCore };
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `PATCH /api/tools-services/{persistentId}`
	 *
	 * Patching a tool with new data for a given persistentId
	 */
	patchTool: {
		method: "patch";
		path: "/api/tools-services/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": ToolCore };
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `PATCH /api/training-materials/{persistentId}`
	 *
	 * Patch training material for given persistentId
	 */
	patchTrainingMaterial: {
		method: "patch";
		path: "/api/training-materials/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": TrainingMaterialCore };
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `PATCH /api/workflows/{persistentId}`
	 *
	 * Patch workflow for given persistentId
	 */
	patchWorkflow: {
		method: "patch";
		path: "/api/workflows/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": WorkflowCore };
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `POST /api/datasets/{persistentId}/commit`
	 *
	 * Committing draft of dataset by its persistentId
	 */
	publishDataset: {
		method: "post";
		path: "/api/datasets/{persistentId}/commit";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `POST /api/publications/{persistentId}/commit`
	 *
	 * Committing draft of publication by its persistentId
	 */
	publishPublication: {
		method: "post";
		path: "/api/publications/{persistentId}/commit";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `POST /api/tools-services/{persistentId}/commit`
	 *
	 * Committing draft of tool by its persistentId
	 */
	publishTool: {
		method: "post";
		path: "/api/tools-services/{persistentId}/commit";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `POST /api/training-materials/{persistentId}/commit`
	 *
	 * Committing draft of training material by its persistentId
	 */
	publishTrainingMaterial: {
		method: "post";
		path: "/api/training-materials/{persistentId}/commit";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `POST /api/workflows/{persistentId}/commit`
	 *
	 * Committing draft of workflow by its persistentId
	 */
	publishWorkflow: {
		method: "post";
		path: "/api/workflows/{persistentId}/commit";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `PUT /api/item-autocomplete-rebuild`
	 */
	rebuildAutocompleteIndex: {
		method: "put";
		path: "/api/item-autocomplete-rebuild";
		parameters: {};
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/oauth/sign-up`
	 *
	 * Sign-up
	 */
	registerOAuth2User: {
		method: "put";
		path: "/api/oauth/sign-up";
		parameters: {};
		requestBody: { "application/json": OAuthRegistrationData };
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `PUT /api/actor-reindex`
	 */
	reindexActors: {
		method: "put";
		path: "/api/actor-reindex";
		parameters: {};
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/concept-reindex`
	 */
	reindexConcepts: {
		method: "put";
		path: "/api/concept-reindex";
		parameters: {};
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/item-reindex`
	 */
	reindexItems: {
		method: "put";
		path: "/api/item-reindex";
		parameters: {};
		responses: {
			"200": never;
		};
	};
	/**
	 * `POST /api/property-types/reorder`
	 *
	 * Reorganize property type order
	 */
	reorderPropertyTypes: {
		method: "post";
		path: "/api/property-types/reorder";
		parameters: {};
		requestBody: { "application/json": PropertyTypesReordering };
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/datasets/{persistentId}/versions/{versionId}/revert`
	 *
	 * Revert dataset to target version by its persistentId and versionId that is reverted to
	 */
	revertDataset: {
		method: "put";
		path: "/api/datasets/{persistentId}/versions/{versionId}/revert";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `PUT /api/datasets/{persistentId}/revert`
	 *
	 * Revert dataset by its persistentId. This method will set its status to ACTIVE and its versioned item to REVIEWED status and active state.
	 */
	revertDataset_1: {
		method: "put";
		path: "/api/datasets/{persistentId}/revert";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `PUT /api/publications/{persistentId}/versions/{versionId}/revert`
	 *
	 * Revert publication to target version by its persistentId and versionId that is reverted to
	 */
	revertPublication: {
		method: "put";
		path: "/api/publications/{persistentId}/versions/{versionId}/revert";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `PUT /api/publications/{persistentId}/revert`
	 *
	 * Revert publication by its persistentId. This method will set its status to ACTIVE and its versioned item to REVIEWED status and active state.
	 */
	revertPublication_1: {
		method: "put";
		path: "/api/publications/{persistentId}/revert";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `PUT /api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}/revert`
	 *
	 * Revert step to target version by its persistentId and versionId that is reverted to
	 */
	revertStep: {
		method: "put";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}/versions/{stepVersionId}/revert";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
				stepVersionId: number;
			};
		};
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `PUT /api/tools-services/{persistentId}/versions/{versionId}/revert`
	 *
	 * Revert tool to target version by its persistentId and versionId that is reverted to
	 */
	revertTool: {
		method: "put";
		path: "/api/tools-services/{persistentId}/versions/{versionId}/revert";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `PUT /api/tools-services/{persistentId}/revert`
	 *
	 * Revert tool by its persistentId. This method will set its status to ACTIVE and its versioned item to REVIEWED status and active state.
	 */
	revertTool_1: {
		method: "put";
		path: "/api/tools-services/{persistentId}/revert";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `PUT /api/training-materials/{persistentId}/versions/{versionId}/revert`
	 *
	 * Revert training material to target version by its persistentId and versionId that is reverted to
	 */
	revertTrainingMaterial: {
		method: "put";
		path: "/api/training-materials/{persistentId}/versions/{versionId}/revert";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `PUT /api/training-materials/{persistentId}/revert`
	 *
	 * Revert training material by its persistentId. This method will set its status to ACTIVE and its versioned item to REVIEWED status and active state.
	 */
	revertTrainingMaterial_1: {
		method: "put";
		path: "/api/training-materials/{persistentId}/revert";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `PUT /api/workflows/{persistentId}/versions/{versionId}/revert`
	 *
	 * Revert workflow to target version by its persistentId and versionId that is reverted to
	 */
	revertWorkflow: {
		method: "put";
		path: "/api/workflows/{persistentId}/versions/{versionId}/revert";
		parameters: {
			path: {
				persistentId: string;
				versionId: number;
			};
		};
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `PUT /api/workflows/{persistentId}/revert`
	 *
	 * Revert workflow by its persistentId. This method will set its status to ACTIVE and its versioned item to REVIEWED status and active state.
	 */
	revertWorkflow_1: {
		method: "put";
		path: "/api/workflows/{persistentId}/revert";
		parameters: {
			path: {
				persistentId: string;
			};
		};
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `GET /api/actor-search`
	 *
	 * Search among actors.
	 */
	searchActors: {
		method: "get";
		path: "/api/actor-search";
		parameters: {
			query: {
				q?: string;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default false
				 */
				advanced?: boolean;
				/**
				 * @default "score"
				 */
				order?: "score" | "name";
			};
		};
		responses: {
			"200": { "application/json": PaginatedSearchActor };
		};
	};
	/**
	 * `GET /api/collection-search`
	 *
	 * Search among actors.
	 */
	searchCollections: {
		method: "get";
		path: "/api/collection-search";
		parameters: {
			query: {
				q?: string;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				/**
				 * @default false
				 */
				advanced?: boolean;
				perpage?: number;
			};
		};
		responses: {
			"200": { "application/json": PaginatedSearchCollection };
		};
	};
	/**
	 * `GET /api/concept-search`
	 *
	 * Search among concepts.
	 */
	searchConcepts: {
		method: "get";
		path: "/api/concept-search";
		parameters: {
			query: {
				q?: string;
				types?: Array<string>;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default false
				 */
				advanced?: boolean;
				/**
				 * @default "score"
				 */
				order?: "score" | "label";
			};
		};
		responses: {
			"200": { "application/json": PaginatedSearchConcepts };
		};
	};
	/**
	 * `GET /api/item-search`
	 *
	 * Search among items.
	 */
	searchItems: {
		method: "get";
		path: "/api/item-search";
		parameters: {
			query: {
				q?: string;
				categories?: Array<
					"tool-or-service" | "training-material" | "publication" | "dataset" | "workflow" | "step"
				>;
				order?: Array<"score" | "label" | "modified-on">;
				/**
				 * Page numbers start at 1
				 */
				page?: number;
				perpage?: number;
				/**
				 * @default false
				 */
				advanced?: boolean;
				/**
				 * @default false
				 */
				includeSteps?: boolean;
			};
		};
		responses: {
			"200": { "application/json": PaginatedSearchItems };
		};
	};
	/**
	 * `POST /api/auth/sign-in`
	 *
	 * Sign into the system
	 */
	signIn: {
		method: "post";
		path: "/api/auth/sign-in";
		parameters: {};
		requestBody: { "application/json": LoginData };
		responses: {
			"200": never;
		};
	};
	/**
	 * `PUT /api/actors/{id}`
	 */
	updateActor: {
		method: "put";
		path: "/api/actors/{id}";
		parameters: {
			path: {
				id: number;
			};
		};
		requestBody: { "application/json": ActorCore };
		responses: {
			"200": { "application/json": ActorDto };
		};
	};
	/**
	 * `PUT /api/actor-roles/{roleCode}`
	 */
	updateActorRole: {
		method: "put";
		path: "/api/actor-roles/{roleCode}";
		parameters: {
			path: {
				roleCode: string;
			};
		};
		requestBody: { "application/json": ActorRoleCore };
		responses: {
			"200": { "application/json": ActorRoleDto };
		};
	};
	/**
	 * `PUT /api/actor-sources/{sourceCode}`
	 */
	updateActorSource: {
		method: "put";
		path: "/api/actor-sources/{sourceCode}";
		parameters: {
			path: {
				sourceCode: string;
			};
		};
		requestBody: { "application/json": ActorSourceCore };
		responses: {
			"200": { "application/json": ActorSourceDto };
		};
	};
	/**
	 * `PUT /api/collections/{id}`
	 *
	 * Updating collection for given id
	 */
	updateCollection: {
		method: "put";
		path: "/api/collections/{id}";
		parameters: {
			path: {
				id: number;
			};
		};
		requestBody: { "application/json": CollectionCreationDto };
		responses: {
			"200": { "application/json": CollectionDto };
		};
	};
	/**
	 * `PUT /api/vocabularies/{vocabulary-code}/concepts/{code}`
	 *
	 * Update concept for given vocabulary code and concept code
	 */
	updateConcept: {
		method: "put";
		path: "/api/vocabularies/{vocabulary-code}/concepts/{code}";
		parameters: {
			path: {
				"vocabulary-code": string;
				code: string;
			};
		};
		requestBody: { "application/json": ConceptCore };
		responses: {
			"200": { "application/json": ConceptDto };
		};
	};
	/**
	 * `PUT /api/datasets/{persistentId}`
	 *
	 * Updating dataset for given persistentId
	 */
	updateDataset: {
		method: "put";
		path: "/api/datasets/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": DatasetCore };
		responses: {
			"200": { "application/json": DatasetDto };
		};
	};
	/**
	 * `PUT /api/items/{itemId}/comments/{id}`
	 *
	 * Update comment for given comment id and itemId
	 */
	updateItemComment: {
		method: "put";
		path: "/api/items/{itemId}/comments/{id}";
		parameters: {
			path: {
				itemId: string;
				id: number;
			};
		};
		requestBody: { "application/json": ItemCommentCore };
		responses: {
			"200": { "application/json": ItemCommentDto };
		};
	};
	/**
	 * `PUT /api/items-relations/{code}`
	 *
	 * Update a type of relation between items
	 */
	updateItemRelation: {
		method: "put";
		path: "/api/items-relations/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		requestBody: { "application/json": ItemRelationCore };
		responses: {
			"200": { "application/json": ItemRelationDto };
		};
	};
	/**
	 * `PUT /api/item-sources/{sourceCode}`
	 *
	 * Update item sources for given source code
	 */
	updateItemSource: {
		method: "put";
		path: "/api/item-sources/{sourceCode}";
		parameters: {
			path: {
				sourceCode: string;
			};
		};
		requestBody: { "application/json": ItemSourceCore };
		responses: {
			"200": { "application/json": ItemSourceDto };
		};
	};
	/**
	 * `PUT /api/media-sources/{code}`
	 *
	 * Updating media source for given media source code
	 */
	updateMediaSource: {
		method: "put";
		path: "/api/media-sources/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		requestBody: { "application/json": MediaSourceCore };
		responses: {
			"200": { "application/json": MediaSourceDto };
		};
	};
	/**
	 * `PUT /api/property-types/{code}`
	 *
	 * Update property type by code
	 */
	updatePropertyType: {
		method: "put";
		path: "/api/property-types/{code}";
		parameters: {
			path: {
				code: string;
			};
		};
		requestBody: { "application/json": PropertyTypeCore };
		responses: {
			"200": { "application/json": PropertyTypeDto };
		};
	};
	/**
	 * `PUT /api/publications/{persistentId}`
	 *
	 * Updating publication for given persistentId
	 */
	updatePublication: {
		method: "put";
		path: "/api/publications/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": PublicationCore };
		responses: {
			"200": { "application/json": PublicationDto };
		};
	};
	/**
	 * `PUT /api/sources/{id}`
	 */
	updateSource: {
		method: "put";
		path: "/api/sources/{id}";
		parameters: {
			path: {
				id: number;
			};
		};
		requestBody: { "application/json": SourceCore };
		responses: {
			"200": { "application/json": SourceDto };
		};
	};
	/**
	 * `PUT /api/workflows/{persistentId}/steps/{stepPersistentId}`
	 *
	 * Updated step for given persistentId and workflow persistentId
	 */
	updateStep: {
		method: "put";
		path: "/api/workflows/{persistentId}/steps/{stepPersistentId}";
		parameters: {
			path: {
				persistentId: string;
				stepPersistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": StepCore };
		responses: {
			"200": { "application/json": StepDto };
		};
	};
	/**
	 * `PUT /api/tools-services/{persistentId}`
	 *
	 * Updating tool for given persistentId
	 */
	updateTool: {
		method: "put";
		path: "/api/tools-services/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": ToolCore };
		responses: {
			"200": { "application/json": ToolDto };
		};
	};
	/**
	 * `PUT /api/training-materials/{persistentId}`
	 *
	 * Updating training material for given persistentId
	 */
	updateTrainingMaterial: {
		method: "put";
		path: "/api/training-materials/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": TrainingMaterialCore };
		responses: {
			"200": { "application/json": TrainingMaterialDto };
		};
	};
	/**
	 * `PUT /api/users/{id}/display-name`
	 *
	 * Update displayed name for given user
	 */
	updateUserDisplayName: {
		method: "put";
		path: "/api/users/{id}/display-name";
		parameters: {
			path: {
				id: number;
			};
		};
		requestBody: { "application/json": UserDisplayNameCore };
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `PUT /api/users/{id}/password`
	 *
	 * Update password for given user
	 */
	updateUserPassword: {
		method: "put";
		path: "/api/users/{id}/password";
		parameters: {
			path: {
				id: number;
			};
		};
		requestBody: { "application/json": NewPasswordData };
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `PUT /api/users/{id}/role/{userRole}`
	 *
	 * Update user role for given user
	 */
	updateUserRole: {
		method: "put";
		path: "/api/users/{id}/role/{userRole}";
		parameters: {
			path: {
				id: number;
				userRole:
					| "contributor"
					| "system-contributor"
					| "moderator"
					| "system-moderator"
					| "administrator";
			};
		};
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `PUT /api/users/{id}/status/{userStatus}`
	 *
	 * Update user status for given user
	 */
	updateUserStatus: {
		method: "put";
		path: "/api/users/{id}/status/{userStatus}";
		parameters: {
			path: {
				id: number;
				userStatus: "during-registration" | "enabled" | "locked";
			};
		};
		responses: {
			"200": { "application/json": UserDto };
		};
	};
	/**
	 * `PUT /api/vocabularies/{code}`
	 *
	 * Update vocabulary for given code and file
	 */
	updateVocabulary: {
		method: "put";
		path: "/api/vocabularies/{code}";
		parameters: {
			path: {
				code: string;
			};
			query: {
				/**
				 * @default false
				 */
				force?: boolean;
				/**
				 * @default false
				 */
				closed?: boolean;
			};
		};
		requestBody?: {
			"multipart/form-data": {
				/**
				 * @format binary
				 */
				ttl: Blob;
			};
		};
		responses: {
			"200": { "application/json": VocabularyBasicDto };
		};
	};
	/**
	 * `PUT /api/workflows/{persistentId}`
	 *
	 * Updating workflow for given persistentId
	 */
	updateWorkflow: {
		method: "put";
		path: "/api/workflows/{persistentId}";
		parameters: {
			path: {
				persistentId: string;
			};
			query: {
				/**
				 * @default false
				 */
				draft?: boolean;
				/**
				 * @default true
				 */
				approved?: boolean;
			};
		};
		requestBody: { "application/json": WorkflowCore };
		responses: {
			"200": { "application/json": WorkflowDto };
		};
	};
	/**
	 * `POST /api/media/upload/full`
	 *
	 * Upload full media file
	 */
	uploadMedia: {
		method: "post";
		path: "/api/media/upload/full";
		parameters: {};
		requestBody?: {
			"multipart/form-data": {
				/**
				 * @format binary
				 */
				file: Blob;
			};
		};
		responses: {
			"200": { "application/json": MediaDetails };
		};
	};
	/**
	 * `POST /api/media/upload/chunk`
	 *
	 * Upload full media file chunk (part)
	 */
	uploadMediaChunk: {
		method: "post";
		path: "/api/media/upload/chunk";
		parameters: {
			query: {
				mediaId?: string;
				no: number;
			};
		};
		requestBody?: {
			"multipart/form-data": {
				/**
				 * @format binary
				 */
				chunk: Blob;
			};
		};
		responses: {
			"200": { "application/json": MediaUploadInfo };
		};
	};
	/**
	 * `PUT /api/oauth/token`
	 */
	validateImplicitGrantToken: {
		method: "put";
		path: "/api/oauth/token";
		parameters: {};
		requestBody: { "application/json": ImplicitGrantTokenData };
		responses: {
			"200": { "application/json": OAuthRegistrationDto };
		};
	};
}
