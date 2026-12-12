/**
 * Authentication.
 *
 * Authenticated requests send the token as `authorization` header, e.g. via
 * `config.headers` or per-request `options.headers`.
 *
 * @example
 * ```ts
 * const token = getAuthToken(await signIn(config, { body: { username, password } }));
 * const { data: user } = await getCurrentUser({ ...config, headers: { authorization: token } });
 * ```
 */

import { defineEndpoint, jsonHeaders, type NoParams } from "./endpoint.ts";
import type { ApiResponse, RequestDescriptor } from "./request.ts";
import type { User } from "./users/types.ts";

/* ================================================================================================
 * Sign in.
 * ============================================================================================== */

export type SignInParams = {
	body: { password: string; username: string };
};

/**
 * Signs in with username and password. The auth token is returned in the `authorization`
 * response header, use `getAuthToken()` to read it.
 */
export const signIn = /* @__PURE__ */ defineEndpoint(
	(params: SignInParams): RequestDescriptor<undefined, "authorization"> => {
		return {
			method: "POST",
			path: "/api/auth/sign-in",
			body: params.body,
			headers: jsonHeaders,
			/** The token is returned in the `authorization` response header, the body is empty. */
			responseType: "void",
			responseHeaders: ["authorization"],
			retries: 0,
		};
	},
);

/**
 * Returns the auth token ("Bearer <jwt>") from a sign-in response, to be sent as
 * `authorization` header as is, including the "Bearer " prefix.
 */
export function getAuthToken(response: ApiResponse<unknown, "authorization">): string {
	const token = response.headers.authorization;
	if (token == null || token === "") {
		throw new Error("Missing authorization header in sign-in response.");
	}
	return token;
}

/* ================================================================================================
 * Current user.
 * ============================================================================================== */

/** Requires authentication. */
export const getCurrentUser = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<User> => {
		return { method: "GET", path: "/api/auth/me", responseType: "json" };
	},
);
