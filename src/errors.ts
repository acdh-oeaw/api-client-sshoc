/**
 * Error details from api error responses.
 *
 * The backend responds with different error bodies (see `MarketplaceExceptionHandler.java`):
 *
 * - validation errors (400): `{ timestamp, status, errors: [{ field, code, args, message }] }`
 * - most other errors: `{ timestamp, status, error }`
 * - errors from spring itself, e.g. 403 for a missing or invalid token:
 *   `{ timestamp, status, error, path }`
 * - an empty body, e.g. 404
 * - a plain text body
 */

import { HttpError } from "@acdh-oeaw/lib";

export interface FieldError {
	/** Error code, e.g. "field.required". */
	code: string;
	/** Path of the invalid field in the request body, e.g. "description" or "properties[0].concept". */
	field: string;
	message: string;
}

/** `ValidationResponse` in the backend. */
interface ValidationErrorBody {
	errors: Array<FieldError & { args?: Array<unknown> | null }>;
	status: number;
	timestamp: string;
}

/** `ErrorResponse` in the backend, and spring's default error body (with `path`). */
interface MessageErrorBody {
	error: string | null;
	path?: string;
	status: number;
	timestamp: string;
}

export interface ErrorDetails {
	/** Validation errors, empty for other errors. */
	fieldErrors: Array<FieldError>;
	/** Error message, `null` for validation errors and empty error responses. */
	message: string | null;
	status: number;
	/** Raw response body, parsed as json if possible. */
	body: unknown;
}

/**
 * Reads the error details of an `HttpError`, returns `null` for other errors.
 *
 * Reads a clone of the response, so the response body can still be read afterwards.
 *
 * @example
 * ```ts
 * try {
 *   await createTool(config, { body });
 * } catch (error) {
 *   const details = await getErrorDetails(error);
 *   details?.fieldErrors; // [{ field: "description", code: "field.required", message: "..." }]
 * }
 * ```
 */
export async function getErrorDetails(error: unknown): Promise<ErrorDetails | null> {
	if (!HttpError.is(error)) return null;

	const { status } = error.response;

	let text = "";
	try {
		text = await error.response.clone().text();
	} catch {
		/** Body already consumed or unreadable. */
	}

	if (text.trim() === "") {
		return { body: null, fieldErrors: [], message: null, status };
	}

	let body: unknown;
	try {
		body = JSON.parse(text);
	} catch {
		return { body: text, fieldErrors: [], message: text, status };
	}

	if (typeof body !== "object" || body === null) {
		return { body, fieldErrors: [], message: null, status };
	}

	/** Trusts the backend's error formats, like response types are trusted elsewhere. */
	const { error: message, errors } = body as Partial<MessageErrorBody & ValidationErrorBody>;

	return {
		body,
		fieldErrors: errors?.map(({ code, field, message }) => ({ code, field, message })) ?? [],
		message: message != null && message !== "" ? message : null,
		status,
	};
}
