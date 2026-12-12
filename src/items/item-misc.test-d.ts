/**
 * Type-level checks of item endpoints not tied to a category against the upstream openapi spec,
 * see `src/test-utils/spec-drift.ts`.
 */

import type { Operations } from "../generated/api.ts";
import type {
	Conforms,
	DataOf,
	Expect,
	ParamsOf,
	SpecBody,
	SpecData,
	SpecParams,
} from "../test-utils/spec-drift.ts";
import type { getInboxMessages } from "../users/inbox.ts";
import type {
	createItemComment,
	deleteItemComment,
	getItemComments,
	getLatestItemComments,
	updateItemComment,
} from "./item-comments.ts";
import type {
	createItemRelatedItem,
	createItemRelation,
	deleteItemRelatedItem,
	deleteItemRelation,
	getItemRelation,
	getItemRelations,
	updateItemRelation,
} from "./item-relations.ts";
import type {
	createItemSource,
	deleteItemSource,
	getItemSource,
	getItemSources,
	updateItemSource,
} from "./item-sources.ts";
import type {
	getContributedItems,
	getDeletedItems,
	getDraftItems,
	getItemCategories,
	getSourceItems,
	getSourceItemsBySourceItemId,
} from "./items.ts";

type Op = Operations;

/** Renamed path params. */
type Renamed<T, TFrom extends string, TTo extends string> = Omit<T, TFrom> & {
	[K in TTo]: T[TFrom & keyof T];
};

export type Checks = [
	/** Items. */
	Expect<
		Conforms<
			SpecData<Op["getItemCategories"]>,
			DataOf<typeof getItemCategories>,
			/** Narrowed to known categories. */
			"[string]"
		>
	>,
	Expect<Conforms<SpecParams<Op["getContributedItems"]>, ParamsOf<typeof getContributedItems>>>,
	Expect<Conforms<SpecData<Op["getContributedItems"]>, DataOf<typeof getContributedItems>>>,
	Expect<Conforms<SpecParams<Op["getMyDraftItems"]>, ParamsOf<typeof getDraftItems>>>,
	Expect<Conforms<SpecData<Op["getMyDraftItems"]>, DataOf<typeof getDraftItems>>>,
	Expect<Conforms<SpecParams<Op["getDeletedItems"]>, ParamsOf<typeof getDeletedItems>>>,
	Expect<Conforms<SpecData<Op["getDeletedItems"]> | null, DataOf<typeof getDeletedItems>>>,
	Expect<Conforms<SpecParams<Op["getItemsForSource"]>, ParamsOf<typeof getSourceItems>>>,
	Expect<Conforms<SpecData<Op["getItemsForSource"]>, DataOf<typeof getSourceItems>>>,
	Expect<
		Conforms<
			SpecParams<Op["getItemsForSourceAndSourceItemId"]>,
			ParamsOf<typeof getSourceItemsBySourceItemId>
		>
	>,
	Expect<
		Conforms<
			SpecData<Op["getItemsForSourceAndSourceItemId"]>,
			DataOf<typeof getSourceItemsBySourceItemId>
		>
	>,

	/** Comments, the spec calls the persistent id `itemId`. */
	Expect<
		Conforms<
			Renamed<SpecParams<Op["getComments"]>, "itemId", "persistentId">,
			ParamsOf<typeof getItemComments>
		>
	>,
	Expect<Conforms<SpecData<Op["getComments"]>, DataOf<typeof getItemComments>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["getLastComments"]>, "itemId", "persistentId">,
			ParamsOf<typeof getLatestItemComments>
		>
	>,
	Expect<Conforms<SpecData<Op["getLastComments"]>, DataOf<typeof getLatestItemComments>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["createItemComment"]>, "itemId", "persistentId">,
			Omit<ParamsOf<typeof createItemComment>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["createItemComment"]>, ParamsOf<typeof createItemComment>["body"]>>,
	Expect<Conforms<SpecData<Op["createItemComment"]>, DataOf<typeof createItemComment>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["updateItemComment"]>, "itemId", "persistentId">,
			Omit<ParamsOf<typeof updateItemComment>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateItemComment"]>, ParamsOf<typeof updateItemComment>["body"]>>,
	Expect<Conforms<SpecData<Op["updateItemComment"]>, DataOf<typeof updateItemComment>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["deleteItemComment"]>, "itemId", "persistentId">,
			ParamsOf<typeof deleteItemComment>
		>
	>,

	/** Item relations. */
	Expect<Conforms<SpecParams<Op["getItemRelations"]>, ParamsOf<typeof getItemRelations>>>,
	Expect<Conforms<SpecData<Op["getItemRelations"]>, DataOf<typeof getItemRelations>>>,
	Expect<Conforms<SpecParams<Op["getItemRelation"]>, ParamsOf<typeof getItemRelation>>>,
	Expect<Conforms<SpecData<Op["getItemRelation"]>, DataOf<typeof getItemRelation>>>,
	Expect<Conforms<SpecBody<Op["createItemRelation"]>, ParamsOf<typeof createItemRelation>["body"]>>,
	Expect<Conforms<SpecData<Op["createItemRelation"]>, DataOf<typeof createItemRelation>>>,
	Expect<
		Conforms<
			SpecParams<Op["updateItemRelation"]>,
			Omit<ParamsOf<typeof updateItemRelation>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateItemRelation"]>, ParamsOf<typeof updateItemRelation>["body"]>>,
	Expect<Conforms<SpecData<Op["updateItemRelation"]>, DataOf<typeof updateItemRelation>>>,
	Expect<Conforms<SpecParams<Op["deleteItemRelation"]>, ParamsOf<typeof deleteItemRelation>>>,
	Expect<
		Conforms<
			SpecParams<Op["createItemRelatedItem"]>,
			Omit<ParamsOf<typeof createItemRelatedItem>, "body">
		>
	>,
	Expect<
		Conforms<SpecBody<Op["createItemRelatedItem"]>, ParamsOf<typeof createItemRelatedItem>["body"]>
	>,
	Expect<Conforms<SpecData<Op["createItemRelatedItem"]>, DataOf<typeof createItemRelatedItem>>>,
	Expect<Conforms<SpecParams<Op["deleteItemRelatedItem"]>, ParamsOf<typeof deleteItemRelatedItem>>>,

	/** Item sources. */
	Expect<Conforms<SpecData<Op["getAllItemSources"]>, DataOf<typeof getItemSources>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["getItemSource"]>, "sourceCode", "code">,
			ParamsOf<typeof getItemSource>
		>
	>,
	Expect<Conforms<SpecData<Op["getItemSource"]>, DataOf<typeof getItemSource>>>,
	Expect<Conforms<SpecBody<Op["createItemSource"]>, ParamsOf<typeof createItemSource>["body"]>>,
	Expect<Conforms<SpecData<Op["createItemSource"]>, DataOf<typeof createItemSource>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["updateItemSource"]>, "sourceCode", "code">,
			Omit<ParamsOf<typeof updateItemSource>, "body">
		>
	>,
	Expect<Conforms<SpecBody<Op["updateItemSource"]>, ParamsOf<typeof updateItemSource>["body"]>>,
	Expect<Conforms<SpecData<Op["updateItemSource"]>, DataOf<typeof updateItemSource>>>,
	Expect<
		Conforms<
			Renamed<SpecParams<Op["deleteItemSource"]>, "sourceCode", "code">,
			ParamsOf<typeof deleteItemSource>
		>
	>,

	/** Inbox. */
	Expect<Conforms<SpecParams<Op["getUserMessages"]>, ParamsOf<typeof getInboxMessages>>>,
	Expect<Conforms<SpecData<Op["getUserMessages"]>, DataOf<typeof getInboxMessages>>>,
];
