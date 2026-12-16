/** Actors, i.e. people and organisations contributing to items. */

import { defineEndpoint, jsonHeaders, path, type NoParams } from "../endpoint.ts";
import type { Paginated, PaginationParams } from "../items/types.ts";
import type { RequestDescriptor } from "../request.ts";
import type {
	Actor,
	ActorDetails,
	ActorHistoryEntry,
	ActorInput,
	ActorRole,
	ActorRoleInput,
	ActorRoleUpdateInput,
	ActorSource,
	ActorSourceInput,
	ActorSourceUpdateInput,
} from "./types.ts";

/* ================================================================================================
 * Actors.
 * ============================================================================================== */

export interface ActorList extends Paginated {
	actors: Array<Actor>;
}

/** Lists actors. */
export const getActors = /* @__PURE__ */ defineEndpoint(
	(params: PaginationParams): RequestDescriptor<ActorList> => {
		return {
			method: "GET",
			path: "/api/actors",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

export type ActorParams = { id: number };

/** Returns an actor. */
export const getActor = /* @__PURE__ */ defineEndpoint(
	(
		params: ActorParams & {
			/**
			 * Include the items the actor contributed to.
			 *
			 * @default false
			 */
			items?: boolean;
		},
	): RequestDescriptor<ActorDetails> => {
		const { id, ...searchParams } = params;
		return { method: "GET", path: path`/api/actors/${id}`, searchParams, responseType: "json" };
	},
);

/** Creates an actor. Requires the "contributor" role. */
export const createActor = /* @__PURE__ */ defineEndpoint(
	(params: { body: ActorInput }): RequestDescriptor<Actor> => {
		return {
			method: "POST",
			path: "/api/actors",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/**
 * Updates an actor. Requires the "contributor" role. Replaces the actor, omitted fields are cleared.
 *
 * `email` is only included in responses for moderators, so when contributors send back an actor as
 * loaded, its email is deleted.
 *
 * @see https://github.com/SSHOC/sshoc-marketplace-backend/issues/659
 */
export const updateActor = /* @__PURE__ */ defineEndpoint(
	(params: ActorParams & { body: ActorInput }): RequestDescriptor<Actor> => {
		return {
			method: "PUT",
			path: path`/api/actors/${params.id}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/**
 * Deletes an actor. Requires the "moderator" role. Fails (400) for contributors of items or
 * collections, and affiliations of other actors.
 */
export const deleteActor = /* @__PURE__ */ defineEndpoint(
	(
		params: ActorParams & {
			/**
			 * Also delete actors which are contributors of inactive items, or of collections, which
			 * they are removed from. Requires the "administrator" role.
			 *
			 * @default false
			 */
			force?: boolean;
		},
	): RequestDescriptor<undefined> => {
		const { id, ...searchParams } = params;
		return { method: "DELETE", path: path`/api/actors/${id}`, searchParams, responseType: "void" };
	},
);

/** Merges other actors into an actor. Requires the "contributor" role. */
export const mergeActors = /* @__PURE__ */ defineEndpoint(
	(
		params: ActorParams & {
			/** IDs of the actors to merge. */
			with: Array<number>;
		},
	): RequestDescriptor<Actor> => {
		return {
			method: "POST",
			path: path`/api/actors/${params.id}/merge`,
			searchParams: { with: params.with },
			responseType: "json",
			retries: 0,
		};
	},
);

/** Returns the merge history of an actor. */
export const getActorHistory = /* @__PURE__ */ defineEndpoint(
	(params: ActorParams): RequestDescriptor<Array<ActorHistoryEntry>> => {
		return { method: "GET", path: path`/api/actors/${params.id}/history`, responseType: "json" };
	},
);

export type SearchActorsParams = PaginationParams & {
	/**
	 * Interpret `q` as search engine query syntax.
	 *
	 * @default false
	 */
	advanced?: boolean;
	/** @default "score" */
	order?: "name" | "score";
	q?: string;

	/**
	 * Not in the OpenAPI spec: indexed fields can be queried via params prefixed with "d.", with
	 * dashes in field names standing for underscores. Supports search engine query syntax.
	 */
	"d.email"?: string;
	"d.external-identifier"?: string;
	"d.name"?: string;
	"d.website"?: string;
};

export interface SearchActorsResponse extends ActorList {
	q?: string;
}

/** Searches actors. */
export const searchActors = /* @__PURE__ */ defineEndpoint(
	(params: SearchActorsParams): RequestDescriptor<SearchActorsResponse> => {
		return {
			method: "GET",
			path: "/api/actor-search",
			searchParams: { ...params },
			responseType: "json",
		};
	},
);

/** Rebuilds the actor search index. Requires the "administrator" role. */
export const reindexActors = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<undefined> => {
		return { method: "PUT", path: "/api/actor-reindex", responseType: "void", timeout: false };
	},
);

/* ================================================================================================
 * Actor sources, i.e. external services where actors have IDs, e.g. "ORCID".
 * ============================================================================================== */

export type ActorSourceParams = { code: string };

/** Lists all actor sources. */
export const getActorSources = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<Array<ActorSource>> => {
		return { method: "GET", path: "/api/actor-sources", responseType: "json" };
	},
);

/** Returns an actor source. */
export const getActorSource = /* @__PURE__ */ defineEndpoint(
	(params: ActorSourceParams): RequestDescriptor<ActorSource> => {
		return { method: "GET", path: path`/api/actor-sources/${params.code}`, responseType: "json" };
	},
);

/** Creates an actor source. Requires the "moderator" role. */
export const createActorSource = /* @__PURE__ */ defineEndpoint(
	(params: { body: ActorSourceInput }): RequestDescriptor<ActorSource> => {
		return {
			method: "POST",
			path: "/api/actor-sources",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates an actor source. Requires the "moderator" role. */
export const updateActorSource = /* @__PURE__ */ defineEndpoint(
	(
		params: ActorSourceParams & { body: ActorSourceUpdateInput },
	): RequestDescriptor<ActorSource> => {
		return {
			method: "PUT",
			path: path`/api/actor-sources/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes an actor source. Requires the "moderator" role. */
export const deleteActorSource = /* @__PURE__ */ defineEndpoint(
	(params: ActorSourceParams): RequestDescriptor<undefined> => {
		return {
			method: "DELETE",
			path: path`/api/actor-sources/${params.code}`,
			responseType: "void",
		};
	},
);

/* ================================================================================================
 * Actor roles, e.g. "author".
 * ============================================================================================== */

export type ActorRoleParams = { code: string };

/** Lists all actor roles. */
export const getActorRoles = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<Array<ActorRole>> => {
		return { method: "GET", path: "/api/actor-roles", responseType: "json" };
	},
);

/** Returns an actor role. */
export const getActorRole = /* @__PURE__ */ defineEndpoint(
	(params: ActorRoleParams): RequestDescriptor<ActorRole> => {
		return { method: "GET", path: path`/api/actor-roles/${params.code}`, responseType: "json" };
	},
);

/** Creates an actor role. Requires the "moderator" role. */
export const createActorRole = /* @__PURE__ */ defineEndpoint(
	(params: { body: ActorRoleInput }): RequestDescriptor<ActorRole> => {
		return {
			method: "POST",
			path: "/api/actor-roles",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates an actor role. Requires the "moderator" role. */
export const updateActorRole = /* @__PURE__ */ defineEndpoint(
	(params: ActorRoleParams & { body: ActorRoleUpdateInput }): RequestDescriptor<ActorRole> => {
		return {
			method: "PUT",
			path: path`/api/actor-roles/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes an actor role. Requires the "moderator" role. */
export const deleteActorRole = /* @__PURE__ */ defineEndpoint(
	(params: ActorRoleParams): RequestDescriptor<undefined> => {
		return {
			method: "DELETE",
			path: path`/api/actor-roles/${params.code}`,
			responseType: "void",
		};
	},
);
