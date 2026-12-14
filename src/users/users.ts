import { defineEndpoint, jsonHeaders, path } from "../endpoint.ts";
import type { Paginated, PaginationParams } from "../items/types.ts";
import type { RequestDescriptor } from "../request.ts";
import type { User, UserRole, UserStatus } from "./types.ts";

export interface UserList extends Paginated {
	users: Array<User>;
}

export type GetUsersParams = PaginationParams & {
	order?: "date" | "username";
	q?: string;
};

/** Lists users. Requires the "moderator" role. */
export const getUsers = /* @__PURE__ */ defineEndpoint(
	(params: GetUsersParams): RequestDescriptor<UserList> => {
		return { method: "GET", path: "/api/users", searchParams: { ...params }, responseType: "json" };
	},
);

export type UserParams = { id: number };

/** Returns a user. Requires the "moderator" role. */
export const getUser = /* @__PURE__ */ defineEndpoint(
	(params: UserParams): RequestDescriptor<User> => {
		return { method: "GET", path: path`/api/users/${params.id}`, responseType: "json" };
	},
);

export interface UserInput {
	displayName?: string;
	email: string;
	password: string;
	/** @default "contributor" */
	role?: UserRole;
	username: string;
}

/** Creates a "config" user, e.g. for scripts. Requires the "administrator" role. */
export const createUser = /* @__PURE__ */ defineEndpoint(
	(params: { body: UserInput }): RequestDescriptor<User> => {
		return {
			method: "POST",
			path: "/api/users",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

export interface NewPasswordInput {
	/** Required when changing one's own password. */
	currentPassword?: string;
	newPassword: string;
	verifiedPassword: string;
}

/**
 * Changes a user's password. Requires the "administrator" role: the API allows changing one's own
 * password, but its security config only lets administrators send this request (403 otherwise).
 */
export const updateUserPassword = /* @__PURE__ */ defineEndpoint(
	(params: UserParams & { body: NewPasswordInput }): RequestDescriptor<User> => {
		return {
			method: "PUT",
			path: path`/api/users/${params.id}/password`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/**
 * Changes a user's display name. Requires the "administrator" role: the API allows changing one's
 * own display name, but its security config only lets administrators send this request (403
 * otherwise).
 */
export const updateUserDisplayName = /* @__PURE__ */ defineEndpoint(
	(params: UserParams & { body: { displayName: string } }): RequestDescriptor<User> => {
		return {
			method: "PUT",
			path: path`/api/users/${params.id}/display-name`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Changes a user's status, e.g. locks a user. Requires the "administrator" role. */
export const updateUserStatus = /* @__PURE__ */ defineEndpoint(
	(params: UserParams & { status: UserStatus }): RequestDescriptor<User> => {
		return {
			method: "PUT",
			path: path`/api/users/${params.id}/status/${params.status}`,
			responseType: "json",
		};
	},
);

/** Changes a user's role. Requires the "administrator" role. */
export const updateUserRole = /* @__PURE__ */ defineEndpoint(
	(params: UserParams & { role: UserRole }): RequestDescriptor<User> => {
		return {
			method: "PUT",
			path: path`/api/users/${params.id}/role/${params.role}`,
			responseType: "json",
		};
	},
);
