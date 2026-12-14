/**
 * Compares the upstream OpenAPI document with the committed snapshot, which the hand-written types
 * are based on. A diff is a prompt to review the affected types and recheck them against the API
 * with the integration tests, not a failure in itself.
 *
 * Usage:
 *   node scripts/check-openapi.ts            # print the diff, exit with 1 if there is one
 *   node scripts/check-openapi.ts --update   # overwrite the snapshot with the upstream document
 */

import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const specUrl = "https://marketplace-api.sshopencloud.eu/v3/api-docs";
const snapshotFilePath = join(import.meta.dirname, "..", "openapi", "sshoc-marketplace.json");

/** Same formatting on both sides, so the diff only shows content changes. */
function normalize(document: unknown): string {
	return JSON.stringify(document, null, "\t") + "\n";
}

async function main() {
	const { values } = parseArgs({ options: { update: { type: "boolean", default: false } } });

	const response = await fetch(specUrl, { headers: { accept: "application/json" } });
	if (!response.ok) {
		throw new Error(`Failed to fetch OpenAPI document: ${String(response.status)}.`);
	}
	const upstream = normalize(await response.json());

	if (values.update) {
		await writeFile(snapshotFilePath, upstream, { encoding: "utf-8" });
		console.log(`Updated ${snapshotFilePath}, update the date in the readme.`);
		return;
	}

	const snapshot = normalize(JSON.parse(await readFile(snapshotFilePath, { encoding: "utf-8" })));

	const directory = await mkdtemp(join(tmpdir(), "openapi-"));
	try {
		const snapshotCopy = join(directory, "snapshot.json");
		const upstreamCopy = join(directory, "upstream.json");
		await writeFile(snapshotCopy, snapshot, { encoding: "utf-8" });
		await writeFile(upstreamCopy, upstream, { encoding: "utf-8" });

		const result = spawnSync(
			"git",
			["diff", "--no-index", "--exit-code", "--", snapshotCopy, upstreamCopy],
			{ stdio: "inherit" },
		);
		if (result.status === 0) {
			console.log("The upstream OpenAPI document matches the snapshot.");
		} else {
			process.exitCode = 1;
		}
	} finally {
		await rm(directory, { force: true, recursive: true });
	}
}

main().catch((error: unknown) => {
	console.error(error);
	process.exitCode = 1;
});
