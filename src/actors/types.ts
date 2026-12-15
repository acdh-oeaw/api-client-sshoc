import type { ItemBasic, IsoDateTimeString, UrlString } from "../items/types.ts";

export interface ActorSource {
	code: string;
	label: string;
	ord: number;
	/** Uses "{source-actor-id}" as placeholder. Missing (or empty) when not set. */
	urlTemplate?: UrlString;
}

export interface ActorExternalId {
	identifier: string;
	identifierService: ActorSource;
}

export interface Actor {
	affiliations: Array<Actor>;
	/** Only included for moderators. */
	email?: string;
	externalIds: Array<ActorExternalId>;
	id: number;
	name: string;
	website?: UrlString;
}

/** Actor returned by `getActor`. */
export interface ActorDetails extends Actor {
	/** Items the actor contributed to, only included with `items: true`. */
	items?: Array<ItemBasic>;
}

export interface ActorRole {
	code: string;
	label: string;
	ord: number;
}

export interface ActorInput {
	/** Actors the actor is affiliated with, by ID. */
	affiliations?: Array<{ id: number }>;
	email?: string;
	externalIds?: Array<{ identifier: string; identifierService: { code: string } }>;
	name: string;
	website?: UrlString;
}

export interface ActorSourceInput {
	code: string;
	label: string;
	ord?: number;
	/** Uses "{source-actor-id}" as placeholder. */
	urlTemplate?: UrlString;
}

export interface ActorRoleInput {
	code: string;
	label: string;
	ord?: number;
}

export interface ActorSourceUpdateInput extends Omit<ActorSourceInput, "code"> {
	/** Ignored, the code in the path identifies the actor source. */
	code?: string;
}

export interface ActorRoleUpdateInput extends Omit<ActorRoleInput, "code"> {
	/** Ignored, the code in the path identifies the actor role. */
	code?: string;
}

/** Created when other actors are merged into an actor. */
export interface ActorHistoryEntry {
	actor: ActorInput;
	dateCreated: IsoDateTimeString;
	/** The merged actor, as JSON string. */
	history: string;
	id: number;
}
