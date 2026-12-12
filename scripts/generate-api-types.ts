/**
 * Generates typescript types from the sshoc marketplace openapi spec.
 *
 * The generated types mirror the spec as-is (including its weaknesses: no required fields, no
 * discriminated unions). They are not part of the public api: hand-written types in `src/` are
 * checked against them, so that upstream changes surface as type errors.
 *
 * Usage:
 *   node scripts/generate-api-types.ts            # generate from the committed spec snapshot
 *   node scripts/generate-api-types.ts --fetch    # update the spec snapshot first
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";

const specUrl = "https://marketplace-api.sshopencloud.eu/v3/api-docs";
const specFilePath = join(import.meta.dirname, "..", "openapi", "sshoc-marketplace.json");
const outputFilePath = join(import.meta.dirname, "..", "src", "generated", "api.ts");

const httpMethods = ["get", "put", "post", "delete", "options", "head", "patch", "trace"] as const;

type HttpMethod = (typeof httpMethods)[number];

interface Schema {
	$ref?: string;
	additionalProperties?: Schema | boolean;
	default?: unknown;
	description?: string;
	enum?: Array<unknown>;
	example?: unknown;
	format?: string;
	items?: Schema;
	minimum?: number;
	/** OpenAPI 3.0 only. */
	nullable?: boolean;
	properties?: Record<string, Schema>;
	required?: Array<string>;
	type?: string | Array<string>;
}

/**
 * Keywords the generator understands. Anything else makes the generator fail, so that we notice
 * when the upstream spec starts using features (e.g. `oneOf`) we have not accounted for.
 */
const supportedSchemaKeywords = new Set<string>([
	"$ref",
	"additionalProperties",
	"default",
	"deprecated",
	"description",
	"enum",
	"example",
	"format",
	"items",
	"maximum",
	"maxLength",
	"minimum",
	"minLength",
	"nullable",
	"pattern",
	"properties",
	"readOnly",
	"required",
	"title",
	"type",
	"uniqueItems",
	"writeOnly",
]);

interface Parameter {
	description?: string;
	in: "cookie" | "header" | "path" | "query";
	name: string;
	required?: boolean;
	schema: Schema;
}

interface Content {
	schema?: Schema;
}

interface Operation {
	description?: string;
	operationId: string;
	parameters?: Array<Parameter>;
	requestBody?: { content: Record<string, Content>; required?: boolean };
	responses: Record<string, { content?: Record<string, Content>; description?: string }>;
	summary?: string;
}

interface Spec {
	components: { schemas: Record<string, Schema> };
	info: { title: string; version: string };
	openapi: string;
	paths: Record<string, Partial<Record<HttpMethod, Operation>>>;
}

async function main() {
	const { values } = parseArgs({ options: { fetch: { type: "boolean", default: false } } });

	if (values.fetch) {
		const response = await fetch(specUrl, { headers: { accept: "application/json" } });
		if (!response.ok) {
			throw new Error(`Failed to fetch openapi spec: ${String(response.status)}.`);
		}
		const spec = (await response.json()) as Spec;
		await mkdir(join(specFilePath, ".."), { recursive: true });
		await writeFile(specFilePath, JSON.stringify(spec, null, "\t") + "\n", { encoding: "utf-8" });
	}

	const spec = JSON.parse(await readFile(specFilePath, { encoding: "utf-8" })) as Spec;

	if (!spec.openapi.startsWith("3.")) {
		throw new Error(`Unsupported openapi version ${spec.openapi}.`);
	}

	await mkdir(join(outputFilePath, ".."), { recursive: true });
	await writeFile(outputFilePath, generate(spec), { encoding: "utf-8" });
}

function generate(spec: Spec): string {
	const lines: Array<string> = [
		"/**",
		` * Generated from "${spec.info.title}" (api version ${spec.info.version}, openapi ${spec.openapi}).`,
		" * Do not edit manually, run `pnpm run api:generate` instead.",
		" */",
		"",
	];

	for (const name of Object.keys(spec.components.schemas).toSorted()) {
		const schema = spec.components.schemas[name]!;
		lines.push(`${printDocComment(schema)}export type ${name} = ${printType(schema, name)};`, "");
	}

	const operations: Array<[path: string, method: HttpMethod, operation: Operation]> = [];
	for (const [path, item] of Object.entries(spec.paths)) {
		for (const method of httpMethods) {
			const operation = item[method];
			if (operation != null) operations.push([path, method, operation]);
		}
	}
	operations.sort(([, , a], [, , b]) => a.operationId.localeCompare(b.operationId));

	lines.push("export interface Operations {");
	for (const [path, method, operation] of operations) {
		const location = operation.operationId;
		const description = [
			`\`${method.toUpperCase()} ${path}\``,
			operation.summary ?? operation.description,
		]
			.filter(Boolean)
			.join("\n\n");
		lines.push(`${printDocComment({ description })}${printKey(operation.operationId)}: {`);
		lines.push(`method: ${JSON.stringify(method)};`, `path: ${JSON.stringify(path)};`);

		lines.push("parameters: {");
		for (const location_ of ["path", "query", "header", "cookie"] as const) {
			const parameters = (operation.parameters ?? []).filter((p) => p.in === location_);
			if (parameters.length === 0) continue;
			lines.push(`${location_}: {`);
			for (const parameter of parameters) {
				const doc = printDocComment({
					default: parameter.schema.default,
					description: parameter.description,
				});
				lines.push(
					`${doc}${printKey(parameter.name)}${parameter.required === true ? "" : "?"}: ${printType(parameter.schema, `${location}.${parameter.name}`)};`,
				);
			}
			lines.push("};");
		}
		lines.push("};");

		if (operation.requestBody != null) {
			lines.push(
				`requestBody${operation.requestBody.required === true ? "" : "?"}: ${printContent(operation.requestBody.content, `${location}.requestBody`)};`,
			);
		}

		lines.push("responses: {");
		for (const [status, response] of Object.entries(operation.responses)) {
			lines.push(
				`${JSON.stringify(status)}: ${printContent(response.content ?? {}, `${location}.responses.${status}`)};`,
			);
		}
		lines.push("};", "};");
	}
	lines.push("}", "");

	return lines.join("\n");
}

function printContent(content: Record<string, Content>, location: string): string {
	const entries = Object.entries(content);
	if (entries.length === 0) return "never";
	return `{ ${entries.map(([mediaType, { schema }]) => `${JSON.stringify(mediaType)}: ${schema != null ? printType(schema, `${location}.${mediaType}`) : "unknown"};`).join(" ")} }`;
}

function printType(schema: Schema, location: string): string {
	const type = printNonNullableType(schema, location);
	return schema.nullable === true ? `${type} | null` : type;
}

function printNonNullableType(schema: Schema, location: string): string {
	for (const keyword of Object.keys(schema)) {
		if (!supportedSchemaKeywords.has(keyword)) {
			throw new Error(`Unsupported schema keyword "${keyword}" at ${location}.`);
		}
	}

	if (schema.$ref != null) {
		const prefix = "#/components/schemas/";
		if (!schema.$ref.startsWith(prefix)) {
			throw new Error(`Unsupported $ref "${schema.$ref}" at ${location}.`);
		}
		return schema.$ref.slice(prefix.length);
	}

	if (schema.enum != null) {
		return schema.enum.map((value) => JSON.stringify(value)).join(" | ");
	}

	const types = Array.isArray(schema.type) ? schema.type : schema.type != null ? [schema.type] : [];

	if (types.length === 0) {
		return schema.properties != null || schema.additionalProperties != null
			? printObjectType(schema, location)
			: "unknown";
	}

	return types
		.map((type) => {
			switch (type) {
				case "array":
					return `Array<${printType(schema.items ?? {}, `${location}[]`)}>`;
				case "boolean":
					return "boolean";
				case "integer":
				case "number":
					return "number";
				case "null":
					return "null";
				case "object":
					return printObjectType(schema, location);
				case "string":
					return schema.format === "binary" ? "Blob" : "string";
				default:
					throw new Error(`Unsupported type "${type}" at ${location}.`);
			}
		})
		.join(" | ");
}

function printObjectType(schema: Schema, location: string): string {
	const required = new Set(schema.required ?? []);
	const members: Array<string> = [];

	for (const [key, property] of Object.entries(schema.properties ?? {})) {
		members.push(
			`${printDocComment(property)}${printKey(key)}${required.has(key) ? "" : "?"}: ${printType(property, `${location}.${key}`)};`,
		);
	}

	const additional = schema.additionalProperties;
	if (additional != null && additional !== false) {
		const valueType =
			additional === true ? "unknown" : printType(additional, `${location}[string]`);
		if (members.length === 0) return `Record<string, ${valueType}>`;
		/** An index signature would have to be compatible with all named properties. */
		return `{\n${members.join("\n")}\n} & Record<string, ${valueType}>`;
	}

	if (members.length === 0) return "Record<string, unknown>";

	return `{\n${members.join("\n")}\n}`;
}

function printKey(key: string): string {
	return /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
}

/** Returns an empty string, or a doc comment including a trailing newline. */
function printDocComment(schema: {
	default?: unknown;
	description?: string | undefined;
	format?: string | undefined;
}): string {
	const lines: Array<string> = [];
	if (schema.description != null && schema.description.trim() !== "") {
		lines.push(...schema.description.trim().split("\n"));
	}
	if (schema.format != null) lines.push(`@format ${schema.format}`);
	if (schema.default !== undefined) lines.push(`@default ${JSON.stringify(schema.default)}`);
	if (lines.length === 0) return "";
	return [
		"/**",
		...lines.map((line) => ` * ${line.replaceAll("*/", "*\\/")}`.trimEnd()),
		" */\n",
	].join("\n");
}

await main();
