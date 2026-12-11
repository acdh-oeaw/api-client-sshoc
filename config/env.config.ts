import { createEnv, ValidationError } from "@acdh-oeaw/validate-env/runtime";
import * as v from "valibot";

export const env = createEnv({
	schema(environment) {
		const Schema = v.object({
			API_BASE_URL: v.pipe(v.string(), v.url()),
		});

		const result = v.safeParse(Schema, environment);

		if (!result.success) {
			throw new ValidationError(v.summarize(result.issues));
		}

		return result.output;
	},
	environment: {
		API_BASE_URL: process.env.API_BASE_URL,
	},
	validation: v.parse(
		v.optional(v.picklist(["disabled", "enabled"]), "enabled"),
		process.env.ENV_VALIDATION,
	),
});
