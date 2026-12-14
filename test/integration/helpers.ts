import { env } from "../../config/env.config.ts";
import {
	deleteTool,
	getAuthToken,
	getErrorDetails,
	getTool,
	signIn,
	type Config,
	type ErrorDetails,
	type ToolInput,
} from "../../src/index.ts";

export const anonymous: Config = { baseUrl: env.SSHOC_API_BASE_URL, timeout: 30_000 };

export async function login(username: string, password: string): Promise<Config> {
	const token = getAuthToken(await signIn(anonymous, { body: { username, password } }));
	return { ...anonymous, headers: { authorization: token } };
}

export const contributorCredentials = {
	username: env.SSHOC_API_USER,
	password: env.SSHOC_API_PASSWORD,
};

export const moderatorCredentials =
	env.SSHOC_API_MODERATOR_USER != null && env.SSHOC_API_MODERATOR_PASSWORD != null
		? { username: env.SSHOC_API_MODERATOR_USER, password: env.SSHOC_API_MODERATOR_PASSWORD }
		: null;

/** All test items are labelled with this prefix, so leftovers can be found. */
export const labelPrefix = "api-client-sshoc test";

const runId = new Date().toISOString();

export function createToolInput(name: string): ToolInput {
	return {
		label: `${labelPrefix} ${runId} ${name}`,
		description: "Created by the api-client-sshoc integration tests, will be deleted.",
		accessibleAt: ["https://example.org/tool"],
	};
}

/** Resolves to the error details of a rejected request, throws if it does not reject. */
export async function getRejection(promise: Promise<unknown>): Promise<ErrorDetails> {
	try {
		await promise;
	} catch (error) {
		const details = await getErrorDetails(error);
		if (details == null) throw error;
		return details;
	}
	throw new Error("Expected request to fail.");
}

/** Resolves to the HTTP status of a request, 200 if it succeeds. */
export async function getStatus(promise: Promise<unknown>): Promise<number> {
	try {
		await promise;
		return 200;
	} catch (error) {
		const details = await getErrorDetails(error);
		if (details == null) throw error;
		return details.status;
	}
}

/**
 * Deletes a (non-draft) tool as moderator, until it responds with 404: suggested items are refused
 * on the first delete, and deleted on the second. Deleted items stay in the database.
 */
export async function deleteToolCompletely(moderator: Config, persistentId: string): Promise<void> {
	for (let attempt = 0; attempt < 3; attempt++) {
		const status = await getStatus(getTool(moderator, { persistentId, approved: false }));
		if (status === 404) return;
		await deleteTool(moderator, { persistentId });
	}
	throw new Error(`Failed to delete tool ${persistentId}.`);
}
