/** OAI-PMH repository (https://www.openarchives.org/OAI/openarchivesprotocol.html), as XML. */

import { defineEndpoint } from "./endpoint.ts";
import type { RequestDescriptor } from "./request.ts";

type Harvest = {
	/** Inclusive lower bound, as date or date-time. */
	from?: string;
	metadataPrefix: string;
	set?: string;
	/** Inclusive upper bound, as date or date-time. */
	until?: string;
};

/** Requests by OAI-PMH verb. Continue incomplete lists with `resumptionToken` only. */
export type OaiPmhParams =
	| { identifier: string; metadataPrefix: string; verb: "GetRecord" }
	| { identifier?: string; verb: "ListMetadataFormats" }
	| { resumptionToken: string; verb: "ListIdentifiers" | "ListRecords" | "ListSets" }
	| { verb: "Identify" }
	| { verb: "ListSets" }
	| (Harvest & { verb: "ListIdentifiers" | "ListRecords" });

/** Sends an OAI-PMH request, and returns the response XML. Protocol errors are returned as XML. */
export const getOaiPmh = /* @__PURE__ */ defineEndpoint(
	(params: OaiPmhParams): RequestDescriptor<string> => {
		return {
			method: "GET",
			path: "/api/oai-pmh/oai-pmh-repository.xml",
			searchParams: { ...params },
			/** The API responds with 406 to `accept: text/plain`. */
			headers: { accept: "application/xml" },
			responseType: "text",
		};
	},
);
