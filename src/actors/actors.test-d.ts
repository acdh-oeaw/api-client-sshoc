/** Type-level checks of the actor endpoints against the upstream openapi spec. */

import type { Operations as Op } from "../generated/api.ts";
import type {
	Conforms,
	DataOf,
	Expect,
	ParamsOf,
	Renamed,
	SpecBody,
	SpecData,
	SpecParams,
} from "../test-utils/spec-drift.ts";
import type {
	createActor,
	createActorRole,
	createActorSource,
	deleteActor,
	deleteActorRole,
	deleteActorSource,
	getActor,
	getActorHistory,
	getActorRole,
	getActorRoles,
	getActors,
	getActorSource,
	getActorSources,
	mergeActors,
	searchActors,
	updateActor,
	updateActorRole,
	updateActorSource,
} from "./actors.ts";

export type Checks = [
	Expect<Conforms<SpecParams<Op["getActors"]>, ParamsOf<typeof getActors>>>,
	/** Lists never include items. */
	Expect<Conforms<SpecData<Op["getActors"]>, DataOf<typeof getActors>, ".actors[].items">>,
	Expect<Conforms<SpecParams<Op["getActor"]>, ParamsOf<typeof getActor>>>,
	Expect<Conforms<SpecData<Op["getActor"]>, DataOf<typeof getActor>>>,
	Expect<Conforms<SpecBody<Op["createActor"]>, ParamsOf<typeof createActor>["body"]>>,
	Expect<Conforms<SpecData<Op["createActor"]>, DataOf<typeof createActor>, ".items">>,
	Expect<Conforms<SpecParams<Op["updateActor"]>, Omit<ParamsOf<typeof updateActor>, "body">>>,
	Expect<Conforms<SpecBody<Op["updateActor"]>, ParamsOf<typeof updateActor>["body"]>>,
	Expect<Conforms<SpecData<Op["updateActor"]>, DataOf<typeof updateActor>, ".items">>,
	Expect<Conforms<SpecParams<Op["deleteActor"]>, ParamsOf<typeof deleteActor>>>,
	Expect<Conforms<SpecParams<Op["mergeActor"]>, ParamsOf<typeof mergeActors>>>,
	Expect<Conforms<SpecData<Op["mergeActor"]>, DataOf<typeof mergeActors>, ".items">>,
	Expect<Conforms<SpecParams<Op["getActorHistory"]>, ParamsOf<typeof getActorHistory>>>,
	Expect<Conforms<SpecData<Op["getActorHistory"]>, DataOf<typeof getActorHistory>>>,
	Expect<Conforms<SpecParams<Op["searchActors"]>, ParamsOf<typeof searchActors>>>,
	Expect<
		Conforms<
			SpecData<Op["searchActors"]>,
			DataOf<typeof searchActors>,
			".actors[].affiliations[].items"
		>
	>,

	Expect<Conforms<SpecData<Op["getAllActorSources"]>, DataOf<typeof getActorSources>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["getActorSource"]>, "sourceCode", "code">,
			ParamsOf<typeof getActorSource>
		>
	>,
	Expect<Conforms<SpecData<Op["getActorSource"]>, DataOf<typeof getActorSource>>>,
	Expect<Conforms<SpecBody<Op["createActorSource"]>, ParamsOf<typeof createActorSource>["body"]>>,
	Expect<Conforms<SpecData<Op["createActorSource"]>, DataOf<typeof createActorSource>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["updateActorSource"]>, "sourceCode", "code">,
			Omit<ParamsOf<typeof updateActorSource>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateActorSource"]>, ParamsOf<typeof updateActorSource>["body"]>>,
	Expect<Conforms<SpecData<Op["updateActorSource"]>, DataOf<typeof updateActorSource>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["deleteActorSource"]>, "sourceCode", "code">,
			ParamsOf<typeof deleteActorSource>
		>
	>,

	Expect<Conforms<SpecData<Op["getAllActorRoles"]>, DataOf<typeof getActorRoles>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["getActorRole"]>, "roleCode", "code">,
			ParamsOf<typeof getActorRole>
		>
	>,
	Expect<Conforms<SpecData<Op["getActorRole"]>, DataOf<typeof getActorRole>>>,
	Expect<Conforms<SpecBody<Op["createActorRole"]>, ParamsOf<typeof createActorRole>["body"]>>,
	Expect<Conforms<SpecData<Op["createActorRole"]>, DataOf<typeof createActorRole>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["updateActorRole"]>, "roleCode", "code">,
			Omit<ParamsOf<typeof updateActorRole>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateActorRole"]>, ParamsOf<typeof updateActorRole>["body"]>>,
	Expect<Conforms<SpecData<Op["updateActorRole"]>, DataOf<typeof updateActorRole>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["deleteActorRole"]>, "roleCode", "code">,
			ParamsOf<typeof deleteActorRole>
		>
	>,
];
