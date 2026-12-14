export interface Config {
	/** @example "https://marketplace-api.sshopencloud.eu" */
	baseUrl: URL | string;
	/**
	 * Custom `fetch` implementation, e.g. to add authentication, caching or framework-specific
	 * options, or for mocking in tests.
	 *
	 * @default globalThis.fetch
	 */
	fetch?: typeof globalThis.fetch;
	/** Headers sent with every request. */
	headers?: HeadersInit;
	/** @default 0 */
	retries?: number;
	/**
	 * Timeout in milliseconds.
	 *
	 * @default 10_000
	 */
	timeout?: number | false;
}

/** Per-request options, override the corresponding `Config` values. */
export interface RequestOptions {
	headers?: HeadersInit;
	retries?: number;
	signal?: AbortSignal;
	timeout?: number | false;
}
