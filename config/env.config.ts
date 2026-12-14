/**
 * Environment variables for the integration tests (`pnpm run test:integration`), which create,
 * update and delete items, so must never run against the production API.
 */

import { createEnv, ValidationError } from "@acdh-oeaw/validate-env/runtime";
import * as v from "valibot";

const productionHostname = "marketplace-api.sshopencloud.eu";

export const env = createEnv({
	schema(environment) {
		const Schema = v.object({
			SSHOC_API_BASE_URL: v.optional(
				v.pipe(
					v.string(),
					v.url(),
					v.check(
						(value) => new URL(value).hostname !== productionHostname,
						"Integration tests must not run against the production api.",
					),
				),
				"https://sshoc-marketplace-api.acdh-dev.oeaw.ac.at",
			),
			/** Account with "contributor" role. */
			SSHOC_API_USER: v.pipe(v.string(), v.nonEmpty()),
			SSHOC_API_PASSWORD: v.pipe(v.string(), v.nonEmpty()),
			/** Account with "moderator" role, optional: enables the review flow tests. */
			SSHOC_API_MODERATOR_USER: v.optional(v.pipe(v.string(), v.nonEmpty())),
			SSHOC_API_MODERATOR_PASSWORD: v.optional(v.pipe(v.string(), v.nonEmpty())),
		});

		const result = v.safeParse(Schema, environment);

		if (!result.success) {
			throw new ValidationError(v.summarize(result.issues));
		}

		return result.output;
	},
	environment: {
		SSHOC_API_BASE_URL: process.env.SSHOC_API_BASE_URL,
		SSHOC_API_USER: process.env.SSHOC_API_USER,
		SSHOC_API_PASSWORD: process.env.SSHOC_API_PASSWORD,
		SSHOC_API_MODERATOR_USER: process.env.SSHOC_API_MODERATOR_USER,
		SSHOC_API_MODERATOR_PASSWORD: process.env.SSHOC_API_MODERATOR_PASSWORD,
	},
	validation: v.parse(
		v.optional(v.picklist(["disabled", "enabled"]), "enabled"),
		process.env.ENV_VALIDATION,
	),
});
