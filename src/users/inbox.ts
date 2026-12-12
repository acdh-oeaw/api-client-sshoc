import { defineEndpoint } from "../endpoint.ts";
import type { Paginated, PaginationParams } from "../items/types.ts";
import type { RequestDescriptor } from "../request.ts";

export interface InboxMessage {
	content: string;
}

export interface InboxMessageList extends Paginated {
	messages: Array<InboxMessage>;
}

/** Lists the current user's messages. Requires authentication. */
export const getInboxMessages = /* @__PURE__ */ defineEndpoint(
	(params: PaginationParams): RequestDescriptor<InboxMessageList> => {
		return { method: "GET", path: "/api/inbox", searchParams: { ...params }, responseType: "json" };
	},
);
