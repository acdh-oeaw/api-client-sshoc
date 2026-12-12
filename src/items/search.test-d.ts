/** Type-level checks against the upstream openapi spec, see `src/test-utils/spec-drift.ts`. */

import type { Config } from "../config.ts";
import type { Operations } from "../generated/api.ts";
import { send, type ApiResponse, type RequestDescriptor } from "../request.ts";
import type { Conforms, Equal, Expect } from "../test-utils/spec-drift.ts";
import {
	searchItems,
	type AutocompleteItemsParams,
	type AutocompleteItemsResponse,
	type SearchItemsParams,
	type SearchItemsResponse,
} from "./search.ts";
import type { ItemCategory, ItemCategoryWithStep } from "./types.ts";

type SearchItems = Operations["searchItems"];
type AutocompleteItems = Operations["autocompleteItems"];

export type Checks = [
	Expect<Conforms<SearchItems["parameters"]["query"], SearchItemsParams>>,
	Expect<
		Conforms<
			SearchItems["responses"]["200"]["application/json"],
			SearchItemsResponse,
			/** Narrowed to known categories, which are always all present. */
			| ".categories[string]"
			/** Narrowed to known facets, which are always all present. */
			| ".facets[string]"
			/** Not returned by the api. */
			| ".items[].contributors[].actor.items"
		>
	>,
	Expect<Conforms<AutocompleteItems["parameters"]["query"], AutocompleteItemsParams>>,
	Expect<
		Conforms<AutocompleteItems["responses"]["200"]["application/json"], AutocompleteItemsResponse>
	>,
];

/** Result items are narrowed by `categories` and `includeSteps`. Never called, only type-checked. */
export async function inference(config: Config) {
	const all = await searchItems(config);
	const datasets = await searchItems(config, { categories: ["dataset", "publication"] });
	const withSteps = await searchItems(config, { includeSteps: true });
	const stepsOnly = await searchItems(config, { categories: ["step"], includeSteps: true });
	const stepsWithoutIncludeSteps = await searchItems(config, { categories: ["step"] });

	/** Custom executors infer the response type from the descriptor. */
	async function customSend<TData, THeaders extends string = never>(
		descriptor: RequestDescriptor<TData, THeaders>,
	): Promise<{ ok: true; response: ApiResponse<TData, THeaders> } | { ok: false }> {
		return { ok: true, response: await send(config, descriptor) };
	}
	const custom = await customSend(searchItems.request({ categories: ["workflow"] }));

	type Category<T> = T extends { data: { items: Array<infer I> } }
		? I extends { category: infer C }
			? C
			: never
		: never;

	return [] as unknown as [
		Expect<Equal<Category<typeof all>, ItemCategory>>,
		Expect<Equal<Category<typeof datasets>, "dataset" | "publication">>,
		Expect<Equal<Category<typeof withSteps>, ItemCategoryWithStep>>,
		Expect<Equal<Category<typeof stepsOnly>, "step">>,
		Expect<Equal<Category<typeof stepsWithoutIncludeSteps>, never>>,
		Expect<
			Equal<
				typeof custom,
				{ ok: true; response: ApiResponse<SearchItemsResponse<"workflow">> } | { ok: false }
			>
		>,
	];
}
