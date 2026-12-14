/**
 * Seeds a local throwaway instance with the data the integration tests expect from the dev API:
 * vocabularies and property types used in tests, an approved publication, and an approved tool
 * with media. Only creates what is missing, so it can run repeatedly.
 *
 * Usage (requires moderator credentials, refuses to run against other hosts than localhost):
 *   pnpm run test:integration:seed
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { env } from "../../config/env.config.ts";
import {
	createPropertyType,
	createPublication,
	createTool,
	createVocabulary,
	deletePropertyType,
	getPropertyType,
	getPublications,
	getTools,
	getVocabulary,
	uploadMedia,
	type Config,
	type PropertyType,
} from "../../src/index.ts";
import { getStatus, login, moderatorCredentials } from "./helpers.ts";

const localHostnames = new Set(["localhost", "127.0.0.1", "[::1]"]);

const fixtures = join(import.meta.dirname, "fixtures");

/** Labels of seeded items, to find them on later runs. */
const seedLabel = "api-client-sshoc seed";

/** 1x1 transparent png. */
const png = Uint8Array.from(
	atob(
		"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
	),
	(char) => char.charCodeAt(0),
);

async function seedVocabulary(moderator: Config, code: string, closed: boolean): Promise<void> {
	if ((await getStatus(getVocabulary(moderator, { code }))) === 200) return;
	const file = new Blob([await readFile(join(fixtures, `${code}.ttl`))], { type: "text/turtle" });
	await createVocabulary(moderator, { code, closed, file });
	console.log(`Created vocabulary "${code}".`);
}

/** Property type as on the dev API, `vocabulary` for "concept" property types. */
interface PropertyTypeSeed {
	code: string;
	groupName: string;
	label: string;
	type: PropertyType["type"];
	vocabulary?: string;
}

async function seedPropertyType(moderator: Config, seed: PropertyTypeSeed): Promise<void> {
	const { code, groupName, label, type, vocabulary } = seed;
	const existing = await getPropertyType(moderator, { code }).then(
		({ data }) => data,
		() => null,
	);
	if (existing != null) {
		if (
			existing.type === type &&
			(vocabulary == null || existing.allowedVocabularies.some((v) => v.code === vocabulary))
		) {
			return;
		}
		/** The type of a property type cannot be changed, so it is recreated. */
		await deletePropertyType(moderator, { code, force: true });
		console.log(`Deleted property type "${code}" of type "${existing.type}", and its properties.`);
	}
	await createPropertyType(moderator, {
		body: {
			code,
			label,
			type,
			groupName,
			...(vocabulary != null ? { allowedVocabularies: [vocabulary] } : {}),
		},
	});
	console.log(`Created property type "${code}".`);
}

async function seedPublication(moderator: Config): Promise<void> {
	const { data } = await getPublications(moderator, { perpage: 100 });
	if (data.publications.some((publication) => publication.label === seedLabel)) return;
	await createPublication(moderator, {
		body: { label: seedLabel, description: "Seeded for the api-client-sshoc integration tests." },
	});
	console.log("Created publication.");
}

async function seedToolWithMedia(moderator: Config): Promise<void> {
	const { data } = await getTools(moderator, { perpage: 100 });
	if (data.tools.some((tool) => tool.label === seedLabel && tool.media.length > 0)) return;
	const { data: media } = await uploadMedia(moderator, {
		file: new Blob([png], { type: "image/png" }),
		filename: "api-client-sshoc-seed.png",
	});
	await createTool(moderator, {
		body: {
			label: seedLabel,
			description: "Seeded for the api-client-sshoc integration tests.",
			media: [{ info: { mediaId: media.mediaId } }],
		},
	});
	console.log("Created tool with media.");
}

async function main(): Promise<void> {
	const { hostname } = new URL(env.SSHOC_API_BASE_URL);
	if (!localHostnames.has(hostname)) {
		throw new Error(`Refusing to seed "${hostname}", only local instances can be seeded.`);
	}
	if (moderatorCredentials == null) {
		throw new Error("Seeding requires moderator credentials.");
	}

	const moderator = await login(moderatorCredentials.username, moderatorCredentials.password);

	/** Property types reference their vocabularies, so these need to exist first. */
	await seedVocabulary(moderator, "invocation-type", true);
	await seedVocabulary(moderator, "sshoc-keyword", false);
	await seedPropertyType(moderator, {
		code: "mode-of-use",
		label: "Mode of use",
		type: "concept",
		groupName: "Categorisation",
		vocabulary: "invocation-type",
	});
	await seedPropertyType(moderator, {
		code: "keyword",
		label: "Keyword",
		type: "concept",
		groupName: "Categorisation",
		vocabulary: "sshoc-keyword",
	});
	await seedPropertyType(moderator, {
		code: "terms-of-use",
		label: "Terms Of Use",
		type: "string",
		groupName: "Access",
	});
	await seedPublication(moderator);
	await seedToolWithMedia(moderator);
}

await main();
