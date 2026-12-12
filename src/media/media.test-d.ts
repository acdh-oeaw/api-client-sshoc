/** Type-level checks of the media endpoints against the upstream openapi spec. */

import type { Operations as Op } from "../generated/api.ts";
import type {
	Conforms,
	DataOf,
	Expect,
	ParamsOf,
	SpecBody,
	SpecData,
	SpecParams,
} from "../test-utils/spec-drift.ts";
import type {
	completeMediaUpload,
	createMediaSource,
	deleteMediaSource,
	getMediaInfo,
	getMediaSource,
	getMediaSources,
	importMedia,
	updateMediaSource,
	uploadMedia,
	uploadMediaChunk,
} from "./media.ts";

export type Checks = [
	Expect<Conforms<SpecParams<Op["getMediaInfo"]>, ParamsOf<typeof getMediaInfo>>>,
	Expect<Conforms<SpecData<Op["getMediaInfo"]>, DataOf<typeof getMediaInfo>>>,
	Expect<Conforms<SpecData<Op["uploadMedia"]>, DataOf<typeof uploadMedia>>>,
	Expect<
		Conforms<SpecParams<Op["uploadMediaChunk"]>, Omit<ParamsOf<typeof uploadMediaChunk>, "chunk">>
	>,
	Expect<Conforms<SpecData<Op["uploadMediaChunk"]>, DataOf<typeof uploadMediaChunk>>>,
	Expect<Conforms<SpecParams<Op["completeMediaUpload"]>, ParamsOf<typeof completeMediaUpload>>>,
	Expect<Conforms<SpecData<Op["completeMediaUpload"]>, DataOf<typeof completeMediaUpload>>>,
	Expect<Conforms<SpecBody<Op["importMedia"]>, ParamsOf<typeof importMedia>["body"]>>,
	Expect<Conforms<SpecData<Op["importMedia"]>, DataOf<typeof importMedia>>>,

	Expect<Conforms<SpecData<Op["getAllMediaSources"]>, DataOf<typeof getMediaSources>>>,
	Expect<Conforms<SpecParams<Op["getMediaSource"]>, ParamsOf<typeof getMediaSource>>>,
	Expect<Conforms<SpecData<Op["getMediaSource"]>, DataOf<typeof getMediaSource>>>,
	Expect<Conforms<SpecBody<Op["createMediaSource"]>, ParamsOf<typeof createMediaSource>["body"]>>,
	Expect<Conforms<SpecData<Op["createMediaSource"]>, DataOf<typeof createMediaSource>>>,
	Expect<
		Conforms<SpecParams<Op["updateMediaSource"]>, Omit<ParamsOf<typeof updateMediaSource>, "body">>
	>,
	Expect<Conforms<SpecBody<Op["updateMediaSource"]>, ParamsOf<typeof updateMediaSource>["body"]>>,
	Expect<Conforms<SpecData<Op["updateMediaSource"]>, DataOf<typeof updateMediaSource>>>,
	Expect<Conforms<SpecParams<Op["deleteMediaSource"]>, ParamsOf<typeof deleteMediaSource>>>,
];
