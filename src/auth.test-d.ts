/** Type-level checks against the upstream openapi spec, see `src/test-utils/spec-drift.ts`. */

import type { SignInParams } from "./auth.ts";
import type { Operations } from "./generated/api.ts";
import type { Conforms, Expect } from "./test-utils/spec-drift.ts";
import type { User } from "./users/types.ts";

export type Checks = [
	Expect<Conforms<Operations["signIn"]["requestBody"]["application/json"], SignInParams["body"]>>,
	Expect<Conforms<Operations["getLoggedInUser"]["responses"]["200"]["application/json"], User>>,
];
