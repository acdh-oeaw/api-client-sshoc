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

import type { Config } from "./config.ts";
import { defineEndpoint, jsonHeaders, type NoParams } from "./endpoint.ts";
import { resolveUrl, type ApiResponse, type RequestDescriptor } from "./request.ts";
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

/* ================================================================================================
 * OAuth sign-in via EOSC.
 * ============================================================================================== */

export type EoscAuthorizationUrlParams = {
	/** Redirect after failed sign-in. */
	failureRedirectUrl: string;
	/** Redirect for first sign-in, with a token to complete the registration. */
	registrationRedirectUrl: string;
	/** Redirect after successful sign-in, with a token. */
	successRedirectUrl: string;
};

/**
 * Returns the URL to start an EOSC sign-in, to navigate to in the browser. After sign-in, the API
 * redirects to one of the given URLs, with a token to exchange with `exchangeOAuthToken`, or
 * `exchangeOAuthRegistrationToken` for first sign-ins.
 */
export function getEoscAuthorizationUrl(
	config: Pick<Config, "baseUrl">,
	params: EoscAuthorizationUrlParams,
): URL {
	return resolveUrl(config, {
		method: "GET",
		path: "/oauth2/authorize/eosc",
		searchParams: {
			"success-redirect-url": params.successRedirectUrl,
			"failure-redirect-url": params.failureRedirectUrl,
			"registration-redirect-url": params.registrationRedirectUrl,
		},
		responseType: "void",
	});
}

/**
 * Exchanges the token from an EOSC sign-in redirect for an auth token, returned in the
 * `authorization` response header, use `getAuthToken()` to read it.
 */
export const exchangeOAuthToken = /* @__PURE__ */ defineEndpoint(
	(params: { body: { token: string } }): RequestDescriptor<undefined, "authorization"> => {
		return {
			method: "PUT",
			path: "/api/oauth/token",
			body: { token: params.body.token, registration: false },
			headers: jsonHeaders,
			responseType: "void",
			responseHeaders: ["authorization"],
			retries: 0,
		};
	},
);

export interface OAuthRegistration {
	displayName?: string;
	email?: string;
	id: number;
}

/**
 * Like `exchangeOAuthToken`, for first sign-ins (via `registrationRedirectUrl`). Also returns the
 * user's registration details, to complete with `signUpOAuth`.
 */
export const exchangeOAuthRegistrationToken = /* @__PURE__ */ defineEndpoint(
	(params: { body: { token: string } }): RequestDescriptor<OAuthRegistration, "authorization"> => {
		return {
			method: "PUT",
			path: "/api/oauth/token",
			body: { token: params.body.token, registration: true },
			headers: jsonHeaders,
			responseType: "json",
			responseHeaders: ["authorization"],
			retries: 0,
		};
	},
);

export interface OAuthRegistrationInput {
	/** Must be `true` to complete the registration. */
	acceptedRegulations: boolean;
	displayName: string;
	email: string;
	/** See `OAuthRegistration["id"]`. */
	id: number;
}

/**
 * Completes the registration of a user signed in via EOSC for the first time. Requires
 * authentication, with the token from `exchangeOAuthRegistrationToken`.
 */
export const signUpOAuth = /* @__PURE__ */ defineEndpoint(
	(params: { body: OAuthRegistrationInput }): RequestDescriptor<User> => {
		return {
			method: "PUT",
			path: "/api/oauth/sign-up",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);
