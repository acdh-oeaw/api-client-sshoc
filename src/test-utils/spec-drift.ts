/**
 * Type utilities to detect drift between hand-written types and types generated from the upstream
 * openapi spec.
 *
 * Two complementary checks:
 *
 * 1. `Expect<IsAssignable<Strict, Spec>>`: the hand-written type is a valid instance of the spec
 *    type, i.e. we have not invented fields or changed field types. Catches upstream type changes
 *    and removed enum members we rely on.
 * 2. `Expect<Equal<SpecDrift<Spec, Strict>, "...">>`: lists what the spec has that the hand-written
 *    type does not, as paths: fields we omit (".a.b"), records we narrow to known keys
 *    (".a[string]"), and enum members or types we narrow (".a = value"). The expected value
 *    documents deliberate deviations; new upstream fields or enum members change the result and
 *    fail the check.
 */

import type { Endpoint } from "../endpoint.ts";

export type Expect<T extends true> = T;

export type Equal<A, B> =
	(<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

export type IsAssignable<From, To> = [From] extends [To] ? true : false;

/** Keys of every member of a union, not just the common ones. */
type AllKeys<T> = T extends unknown ? keyof T : never;

/** Property type of every union member that has the key. */
type PropertyOf<T, K extends PropertyKey> = T extends unknown
	? K extends keyof T
		? T[K]
		: never
	: never;

type ElementOf<T> = T extends ReadonlyArray<infer U> ? U : never;

type IsRecord<T> = string extends keyof T ? true : false;

type Depth = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8];

export type SpecDrift<TSpec, TStrict, TPath extends string = "", TDepth extends number = 8> = [
	TDepth,
] extends [never]
	? never
	: NonNullable<TSpec> extends ReadonlyArray<unknown>
		? SpecDrift<
				ElementOf<NonNullable<TSpec>>,
				ElementOf<NonNullable<TStrict>>,
				`${TPath}[]`,
				Depth[TDepth]
			>
		: NonNullable<TSpec> extends Record<PropertyKey, unknown>
			? IsRecord<NonNullable<TSpec>> extends true
				? | (IsRecord<NonNullable<TStrict>> extends true ? never : `${TPath}[string]`)
					| SpecDrift<
							NonNullable<TSpec>[string],
							NonNullable<TStrict>[keyof NonNullable<TStrict>],
							`${TPath}[string]`,
							Depth[TDepth]
					  >
				: {
						[K in keyof NonNullable<TSpec> & string]-?: K extends AllKeys<NonNullable<TStrict>>
							? SpecDrift<
									NonNullable<TSpec>[K],
									PropertyOf<NonNullable<TStrict>, K>,
									`${TPath}.${K}`,
									Depth[TDepth]
								>
							: `${TPath}.${K}`;
					}[keyof NonNullable<TSpec> & string]
			: unknown extends TSpec
				? never
				: [Exclude<NonNullable<TSpec>, NonNullable<TStrict>>] extends [never]
					? never
					: `${TPath} = ${Printable<Exclude<NonNullable<TSpec>, NonNullable<TStrict>>>}`;

type Printable<T> = T extends string
	? string extends T
		? "string"
		: T
	: T extends number
		? "number"
		: T extends boolean
			? "boolean"
			: "unknown";

/**
 * Combines both checks, use as `Expect<Conforms<Spec, Strict, ExpectedDrift>>`. On failure, the
 * type error shows what is wrong, e.g. `{ unexpected: ".a.b"; resolved: never }`.
 */
export type Conforms<TSpec, TStrict, TExpectedDrift = never> =
	IsAssignable<TStrict, TSpec> extends false
		? "Not assignable to the spec type, check with `IsAssignable<Strict, Spec>`."
		: Equal<SpecDrift<TSpec, TStrict>, TExpectedDrift> extends true
			? true
			: {
					/** In the spec, but neither in the hand-written type nor in the expected drift. */
					unexpected: Exclude<SpecDrift<TSpec, TStrict>, TExpectedDrift>;
					/** In the expected drift, but no longer a difference. */
					resolved: Exclude<TExpectedDrift, SpecDrift<TSpec, TStrict>>;
				};

/* ================================================================================================
 * Operations and endpoints.
 * ============================================================================================== */

/** Path and query params of a spec operation. */
export type SpecParams<T> = T extends { parameters: { path?: infer P; query?: infer Q } }
	? (unknown extends P ? {} : P) & (unknown extends Q ? {} : Q)
	: never;

/** Json request body of a spec operation. */
export type SpecBody<T> = T extends { requestBody: { "application/json": infer B } } ? B : never;

/** Json response body of a spec operation. */
export type SpecData<T> = T extends { responses: { "200": { "application/json": infer D } } }
	? D
	: never;

export type ParamsOf<T> = T extends Endpoint<infer P, any, any> ? P : never;

export type DataOf<T> = T extends Endpoint<any, infer D, any> ? D : never;

/** Spec params with a renamed param, e.g. `Renamed<SpecParams<Op>, "sourceCode", "code">`. */
export type Renamed<T, TFrom extends string, TTo extends string> = Omit<T, TFrom> & {
	[K in TTo]: T[TFrom & keyof T];
};
