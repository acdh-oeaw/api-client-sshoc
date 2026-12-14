import { createUrl, createUrlSearchParams, request, type RequestBody } from "@acdh-oeaw/lib";

import type { Config, RequestOptions } from "./config.ts";

/**
 * Type-only key carrying the response type of a request descriptor. Never set at runtime.
 */
export declare const responseDataType: unique symbol;

type SearchParamValue = boolean | number | string | null | undefined;

export type SearchParams = Record<string, SearchParamValue | Array<SearchParamValue>>;

/**
 * How the response body is read into `ApiResponse["data"]`:
 *
 * - "blob": the response body as `Blob`, e.g. for media files.
 * - "json": the parsed response body.
 * - "text": the response body as string.
 * - "void": `undefined`, the response body is discarded.
 */
export type ResponseType = "blob" | "json" | "text" | "void";

/**
 * What every request resolves to. `headers` only contains the headers listed in the descriptor's
 * `responseHeaders`, as plain (serializable) object.
 */
export interface ApiResponse<TData, THeaders extends string = never> {
	data: TData;
	headers: { [K in THeaders]: string | null };
}

/**
 * Describes a request, independent of where and how it is sent. Plain, serializable data, so it
 * can e.g. be used as a tanstack query key.
 *
 * Execute with `send(config, descriptor)`, or with a custom `Executor`.
 */
export interface RequestDescriptor<TData, THeaders extends string = never> {
	method: "DELETE" | "GET" | "PATCH" | "POST" | "PUT";
	/** Relative to `Config["baseUrl"]`. */
	path: string;
	searchParams?: SearchParams;
	/**
	 * Request body: JSON-serializable data, sent with `content-type: application/json`, or
	 * `FormData` for file uploads, which is not serializable.
	 */
	body?: unknown;
	/** Endpoint-specific headers, e.g. `content-type`. */
	headers?: Record<string, string>;
	responseType: ResponseType;
	/**
	 * Response headers to include in `ApiResponse["headers"]`. Note that browsers only expose
	 * cross-origin response headers allowed by the server (`access-control-expose-headers`).
	 */
	responseHeaders?: ReadonlyArray<THeaders>;
	/** Endpoint-specific retries, overrides `Config["retries"]`. */
	retries?: number;
	/** Endpoint-specific timeout in milliseconds, overrides `Config["timeout"]`. */
	timeout?: number | false;
	readonly [responseDataType]?: TData;
}

/**
 * A function that sends request descriptors, e.g. with a different HTTP client. Config, auth and
 * the client are captured when creating the executor, so `(descriptor) => send(config, descriptor)`
 * is one too.
 *
 * Needs to handle `body` (JSON-encode, except `FormData`), `responseType` and `responseHeaders`
 * (the sign-in endpoints return the token in the `authorization` header). Use `resolveUrl` for the
 * request URL.
 *
 * @example
 * ```ts
 * const execute: Executor = async (descriptor) => {
 * 	const response = await client(resolveUrl(config, descriptor), {
 * 		method: descriptor.method,
 * 		headers: { authorization: token, ...descriptor.headers },
 * 		body:
 * 			descriptor.body === undefined || descriptor.body instanceof FormData
 * 				? (descriptor.body ?? null)
 * 				: JSON.stringify(descriptor.body),
 * 	});
 * 	const headers = Object.fromEntries(
 * 		(descriptor.responseHeaders ?? []).map((name) => [name, response.headers.get(name)]),
 * 	);
 * 	const data = descriptor.responseType === "void" ? undefined : await response[descriptor.responseType]();
 * 	return { data, headers } as ApiResponse<any, any>;
 * };
 *
 * const { data } = await execute(searchItems.request({ q: "corpus" }));
 * ```
 */
export type Executor = <TData, THeaders extends string = never>(
	descriptor: RequestDescriptor<TData, THeaders>,
) => Promise<ApiResponse<TData, THeaders>>;

/**
 * Drops empty strings, also in arrays, like `null` and `undefined`. The API treats empty values as
 * filters, e.g. `f.keyword=` matches nothing.
 */
function withoutEmptyValues(searchParams: SearchParams): SearchParams {
	const result: SearchParams = {};
	for (const [key, value] of Object.entries(searchParams)) {
		if (Array.isArray(value)) {
			result[key] = value.filter((v) => v !== "");
		} else if (value !== "") {
			result[key] = value;
		}
	}
	return result;
}

/** Resolves the request URL, without empty search params (`null`, `undefined` and `""`). */
export function resolveUrl(
	config: Pick<Config, "baseUrl">,
	descriptor: RequestDescriptor<unknown, string>,
): URL {
	return createUrl({
		baseUrl: config.baseUrl,
		pathname: descriptor.path,
		...(descriptor.searchParams != null
			? { searchParams: createUrlSearchParams(withoutEmptyValues(descriptor.searchParams)) }
			: {}),
	});
}

/**
 * Sends a request, and resolves to the response data (as determined by the descriptor's
 * `responseType`) and the headers listed in the descriptor's `responseHeaders`.
 *
 * Throws `HttpError`, `TimeoutError`, `AbortError` or `NetworkError` on failure. For a `Result`
 * instead, wrap with `result(() => send(config, descriptor))` from `@acdh-oeaw/lib`.
 *
 * Precedence for headers, `retries` and `timeout`: `options` > descriptor > `config`.
 */
export async function send<TData, THeaders extends string = never>(
	config: Config,
	descriptor: RequestDescriptor<TData, THeaders>,
	options: RequestOptions = {},
): Promise<ApiResponse<TData, THeaders>> {
	const headers = new Headers(config.headers);
	for (const init of [descriptor.headers, options.headers]) {
		new Headers(init).forEach((value, key) => {
			headers.set(key, value);
		});
	}

	const retries = options.retries ?? descriptor.retries ?? config.retries;
	const timeout = options.timeout ?? descriptor.timeout ?? config.timeout;

	const url = resolveUrl(config, descriptor);
	const init = {
		headers,
		method: descriptor.method.toLowerCase() as Lowercase<RequestDescriptor<TData>["method"]>,
		/** `request` JSON-encodes plain objects and arrays. */
		...(descriptor.body !== undefined ? { body: descriptor.body as RequestBody } : {}),
		...(config.fetch != null ? { fetch: config.fetch } : {}),
		...(retries != null ? { retries } : {}),
		...(options.signal != null ? { signal: options.signal } : {}),
		...(timeout != null ? { timeout } : {}),
	};

	const result = await sendRequest(url, init, descriptor.responseType);
	if (result.error != null) throw result.error;

	const responseHeaders = {} as Record<string, string | null>;
	for (const name of descriptor.responseHeaders ?? []) {
		responseHeaders[name] = result.value.headers.get(name);
	}

	return {
		/** `undefined` for `responseType: "void"`, by convention of the descriptor's `TData`. */
		data: (descriptor.responseType === "void" ? undefined : result.value.data) as TData,
		headers: responseHeaders as ApiResponse<TData, THeaders>["headers"],
	};
}

type RequestInit = Omit<Parameters<typeof request>[1], "responseType">;

function sendRequest(url: URL, init: RequestInit, responseType: ResponseType) {
	switch (responseType) {
		case "blob": {
			return request(url, { ...init, responseType: "blob" });
		}
		case "json": {
			return request<unknown>(url, { ...init, responseType: "json" });
		}
		case "text": {
			return request(url, { ...init, responseType: "text" });
		}
		case "void": {
			return request(url, { ...init, responseType: "void" });
		}
	}
}
