import type { Config, RequestOptions } from "./config.ts";
import { send, type ApiResponse, type RequestDescriptor } from "./request.ts";

/** Params are optional when all of their fields are. */
type ParamsArgs<TParams, TRest extends Array<unknown>> = {} extends TParams
	? [params?: TParams, ...TRest]
	: [params: TParams, ...TRest];

/**
 * An endpoint sends a request: `endpoint(config, params, options)`. `endpoint.request(params)`
 * creates the request descriptor, without sending it.
 */
export interface Endpoint<TParams, TData, THeaders extends string = never> {
	(
		config: Config,
		...args: ParamsArgs<TParams, [options?: RequestOptions]>
	): Promise<ApiResponse<TData, THeaders>>;
	request: (...args: ParamsArgs<TParams, []>) => RequestDescriptor<TData, THeaders>;
}

/** Params of an endpoint, e.g. `EndpointParams<typeof getActor>`. */
export type EndpointParams<T> = T extends Endpoint<infer TParams, any, any> ? TParams : never;

/** Response data of an endpoint, e.g. `EndpointData<typeof getActor>`. */
export type EndpointData<T> = T extends Endpoint<any, infer TData, any> ? TData : never;

/** For endpoints without params. */
export type NoParams = Record<never, never>;

/**
 * Defines an endpoint from a function creating its request descriptor. Use with a
 * `@__PURE__` annotation, so unused endpoints can be tree-shaken.
 */
export function defineEndpoint<TParams, TData, THeaders extends string = never>(
	createRequest: (params: TParams) => RequestDescriptor<TData, THeaders>,
): Endpoint<TParams, TData, THeaders> {
	function request(params?: TParams): RequestDescriptor<TData, THeaders> {
		return createRequest(params ?? ({} as TParams));
	}

	function endpoint(
		config: Config,
		params?: TParams,
		options?: RequestOptions,
	): Promise<ApiResponse<TData, THeaders>> {
		return send(config, request(params), options);
	}

	return Object.assign(endpoint, { request }) as Endpoint<TParams, TData, THeaders>;
}

/** Tagged template for paths, encodes interpolated path params. */
export function path(strings: TemplateStringsArray, ...values: Array<number | string>): string {
	let result = strings[0] ?? "";
	values.forEach((value, index) => {
		result += encodeURIComponent(String(value)) + (strings[index + 1] ?? "");
	});
	return result;
}

export const jsonHeaders = { "content-type": "application/json" } as const;
