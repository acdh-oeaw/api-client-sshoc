/** Type-level checks against the upstream openapi spec, see `src/test-utils/spec-drift.ts`. */

import type { Operations } from "../generated/api.ts";
import type { Conforms, Expect } from "../test-utils/spec-drift.ts";
import type {
	CommitToolDraftParams,
	CreateToolParams,
	DeleteToolParams,
	GetToolParams,
	GetToolsParams,
	GetToolsResponse,
	UpdateToolParams,
} from "./tools.ts";
import type { Tool } from "./types.ts";

type Params<T extends { parameters: { path?: unknown; query?: unknown } }> =
	T["parameters"]["path"] & T["parameters"]["query"];

/** Every item category's spec type allows all categories. */
type NarrowedCategory<TPath extends string> =
	| `${TPath}.category = ${"dataset" | "publication" | "step" | "training-material" | "workflow"}`
	/** Not returned by the api. */
	| `${TPath}.contributors[].actor.items`;

/** Upstream operation id is wrong: "getDataset" is `GET /api/tools-services/{persistentId}`. */
type GetTool = Operations["getDataset"];

export type Checks = [
	Expect<Conforms<Params<Operations["getTools"]>, GetToolsParams>>,
	Expect<
		Conforms<
			Operations["getTools"]["responses"]["200"]["application/json"],
			GetToolsResponse,
			NarrowedCategory<".tools[]">
		>
	>,

	Expect<Conforms<Params<GetTool>, GetToolParams>>,
	Expect<Conforms<GetTool["responses"]["200"]["application/json"], Tool, NarrowedCategory<"">>>,

	Expect<Conforms<Params<Operations["createTool"]>, Omit<CreateToolParams, "body">>>,
	Expect<
		Conforms<Operations["createTool"]["requestBody"]["application/json"], CreateToolParams["body"]>
	>,
	Expect<
		Conforms<
			Operations["createTool"]["responses"]["200"]["application/json"],
			Tool,
			NarrowedCategory<"">
		>
	>,

	Expect<Conforms<Params<Operations["updateTool"]>, Omit<UpdateToolParams, "body">>>,
	Expect<
		Conforms<Operations["updateTool"]["requestBody"]["application/json"], UpdateToolParams["body"]>
	>,
	Expect<
		Conforms<
			Operations["updateTool"]["responses"]["200"]["application/json"],
			Tool,
			NarrowedCategory<"">
		>
	>,

	Expect<Conforms<Params<Operations["deleteTool"]>, DeleteToolParams>>,

	Expect<Conforms<Params<Operations["publishTool"]>, CommitToolDraftParams>>,
	Expect<
		Conforms<
			Operations["publishTool"]["responses"]["200"]["application/json"],
			Tool,
			NarrowedCategory<"">
		>
	>,
];
