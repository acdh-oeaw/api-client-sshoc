/**
 * Type-level checks of the user, source, collection, oauth and SKG endpoints against the upstream
 * openapi spec. OAI-PMH is not checked: the spec only has a generic `allRequestParams` param.
 */

import type { exchangeOAuthRegistrationToken, exchangeOAuthToken, signUpOAuth } from "./auth.ts";
import type {
	createCollection,
	deleteCollection,
	getCollection,
	getCollections,
	reviewCollectionSuggestion,
	searchCollections,
	suggestCollectionItem,
	updateCollection,
} from "./collections/collections.ts";
import type { Operations as Op } from "./generated/api.ts";
import type { getSkgProduct, getSkgProducts } from "./skg.ts";
import type { createSource, deleteSource, getSource, getSources, updateSource } from "./sources.ts";
import type {
	Conforms,
	DataOf,
	Expect,
	ParamsOf,
	Renamed,
	SpecBody,
	SpecData,
	SpecParams,
} from "./test-utils/spec-drift.ts";
import type {
	createUser,
	getUser,
	getUsers,
	updateUserDisplayName,
	updateUserPassword,
	updateUserRole,
	updateUserStatus,
} from "./users/users.ts";

type SpecJsonLd<T> = T extends { responses: { "200": { "application/ld+json": infer D } } }
	? D
	: never;

export type Checks = [
	/** Users. */
	Expect<Conforms<SpecParams<Op["getUsers"]>, ParamsOf<typeof getUsers>>>,
	Expect<Conforms<SpecData<Op["getUsers"]>, DataOf<typeof getUsers>>>,
	Expect<Conforms<SpecParams<Op["getUser"]>, ParamsOf<typeof getUser>>>,
	Expect<Conforms<SpecData<Op["getUser"]>, DataOf<typeof getUser>>>,
	Expect<Conforms<SpecBody<Op["createUser"]>, ParamsOf<typeof createUser>["body"]>>,
	Expect<Conforms<SpecData<Op["createUser"]>, DataOf<typeof createUser>>>,
	Expect<
		Conforms<
			SpecParams<Op["updateUserPassword"]>,
			Omit<ParamsOf<typeof updateUserPassword>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateUserPassword"]>, ParamsOf<typeof updateUserPassword>["body"]>>,
	Expect<
		Conforms<
			SpecParams<Op["updateUserDisplayName"]>,
			Omit<ParamsOf<typeof updateUserDisplayName>, "body">
		>
	>,
	Expect<
		Conforms<SpecBody<Op["updateUserDisplayName"]>, ParamsOf<typeof updateUserDisplayName>["body"]>
	>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["updateUserStatus"]>, "userStatus", "status">,
			ParamsOf<typeof updateUserStatus>
		>
	>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["updateUserRole"]>, "userRole", "role">,
			ParamsOf<typeof updateUserRole>
		>
	>,
	Expect<Conforms<SpecData<Op["updateUserRole"]>, DataOf<typeof updateUserRole>>>,

	/** Sources. */
	Expect<Conforms<SpecParams<Op["getSources"]>, ParamsOf<typeof getSources>>>,
	Expect<Conforms<SpecData<Op["getSources"]>, DataOf<typeof getSources>>>,
	Expect<Conforms<SpecParams<Op["getSource"]>, ParamsOf<typeof getSource>>>,
	Expect<Conforms<SpecData<Op["getSource"]>, DataOf<typeof getSource>>>,
	Expect<Conforms<SpecBody<Op["createSource"]>, ParamsOf<typeof createSource>["body"]>>,
	Expect<Conforms<SpecData<Op["createSource"]>, DataOf<typeof createSource>>>,
	Expect<Conforms<SpecParams<Op["updateSource"]>, Omit<ParamsOf<typeof updateSource>, "body">>>,
	Expect<Conforms<SpecBody<Op["updateSource"]>, ParamsOf<typeof updateSource>["body"]>>,
	Expect<Conforms<SpecParams<Op["deleteSource"]>, ParamsOf<typeof deleteSource>>>,

	/** Collections. */
	Expect<Conforms<SpecParams<Op["getCollections"]>, ParamsOf<typeof getCollections>>>,
	/** Lists have no items. */
	Expect<
		Conforms<
			SpecData<Op["getCollections"]>,
			DataOf<typeof getCollections>,
			".collections[].collectionItems" | ".collections[].contributors[].actor.items"
		>
	>,
	Expect<Conforms<SpecParams<Op["getCollection"]>, ParamsOf<typeof getCollection>>>,
	Expect<
		Conforms<
			SpecData<Op["getCollection"]>,
			DataOf<typeof getCollection>,
			".contributors[].actor.items"
		>
	>,
	/** `recommended` is ignored, only moderators can set it, with an endpoint not yet in the spec. */
	Expect<
		Conforms<
			SpecBody<Op["createCollection"]>,
			ParamsOf<typeof createCollection>["body"],
			".recommended"
		>
	>,
	Expect<
		Conforms<
			SpecData<Op["createCollection"]>,
			DataOf<typeof createCollection>,
			".contributors[].actor.items"
		>
	>,
	Expect<
		Conforms<SpecParams<Op["updateCollection"]>, Omit<ParamsOf<typeof updateCollection>, "body">>
	>,
	Expect<
		Conforms<
			SpecBody<Op["updateCollection"]>,
			ParamsOf<typeof updateCollection>["body"],
			".recommended"
		>
	>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["deleteCollection"]>, "collectionId", "id">,
			ParamsOf<typeof deleteCollection>
		>
	>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["addCollectionSuggestions"]>, "collectionId", "id">,
			Omit<ParamsOf<typeof suggestCollectionItem>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecBody<Op["addCollectionSuggestions"]>,
			ParamsOf<typeof suggestCollectionItem>["body"]
		>
	>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["changeCollectionSuggestionStatus"]>, "collectionId", "id">,
			Omit<ParamsOf<typeof reviewCollectionSuggestion>, "body">
		>
	>,
	Expect<
		Conforms<
			SpecBody<Op["changeCollectionSuggestionStatus"]>,
			ParamsOf<typeof reviewCollectionSuggestion>["body"]
		>
	>,
	Expect<Conforms<SpecParams<Op["searchCollections"]>, ParamsOf<typeof searchCollections>>>,
	/** Not returned by the api, search results are always visible. */
	Expect<
		Conforms<
			SpecData<Op["searchCollections"]>,
			DataOf<typeof searchCollections>,
			".collections[].visible"
		>
	>,

	/** OAuth, the client sets `registration`. */
	Expect<
		Conforms<
			Omit<SpecBody<Op["validateImplicitGrantToken"]>, "registration">,
			ParamsOf<typeof exchangeOAuthToken>["body"]
		>
	>,
	Expect<
		Conforms<
			Omit<SpecBody<Op["validateImplicitGrantToken"]>, "registration">,
			ParamsOf<typeof exchangeOAuthRegistrationToken>["body"]
		>
	>,
	Expect<
		Conforms<
			SpecData<Op["validateImplicitGrantToken"]>,
			DataOf<typeof exchangeOAuthRegistrationToken>
		>
	>,
	Expect<Conforms<SpecBody<Op["registerOAuth2User"]>, ParamsOf<typeof signUpOAuth>["body"]>>,
	Expect<Conforms<SpecData<Op["registerOAuth2User"]>, DataOf<typeof signUpOAuth>>>,

	/** SKG. */
	Expect<Conforms<SpecParams<Op["getProducts"]>, ParamsOf<typeof getSkgProducts>>>,
	Expect<Conforms<SpecJsonLd<Op["getProducts"]>, DataOf<typeof getSkgProducts>>>,
	Expect<Conforms<SpecParams<Op["getProduct"]>, ParamsOf<typeof getSkgProduct>>>,
	Expect<Conforms<SpecJsonLd<Op["getProduct"]>, DataOf<typeof getSkgProduct>>>,
];
