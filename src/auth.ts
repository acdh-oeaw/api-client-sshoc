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

import type { Config, RequestOptions } from "./config.ts";
import { send, type ApiResponse, type RequestDescriptor } from "./request.ts";
import type { User } from "./users/types.ts";

/* ================================================================================================
 * Sign in.
 * ============================================================================================== */

export type SignInParams = {
	body: { password: string; username: string };
};

function signInRequest(params: SignInParams): RequestDescriptor<undefined, "authorization"> {
	return {
		method: "POST",
		path: "/api/auth/sign-in",
		body: params.body,
		headers: { "content-type": "application/json" },
		/** The token is returned in the `authorization` response header, the body is empty. */
		responseType: "void",
		responseHeaders: ["authorization"],
		retries: 0,
	};
}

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

/**
 * Signs in with username and password. The auth token is returned in the `authorization`
 * response header, use `getAuthToken()` to read it.
 */
export const signIn = /* @__PURE__ */ Object.assign(
	function signIn(
		config: Config,
		params: SignInParams,
		options?: RequestOptions,
	): Promise<ApiResponse<undefined, "authorization">> {
		return send(config, signInRequest(params), options);
	},
	{ request: signInRequest },
);

/* ================================================================================================
 * Current user.
 * ============================================================================================== */

function getCurrentUserRequest(): RequestDescriptor<User> {
	return { method: "GET", path: "/api/auth/me", responseType: "json" };
}

/** Requires authentication. */
export const getCurrentUser = /* @__PURE__ */ Object.assign(
	function getCurrentUser(config: Config, options?: RequestOptions): Promise<ApiResponse<User>> {
		return send(config, getCurrentUserRequest(), options);
	},
	{ request: getCurrentUserRequest },
);
