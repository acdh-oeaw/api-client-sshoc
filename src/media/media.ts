/**
 * Media files, uploaded or imported from URLs, and media sources. Media are referenced in items
 * by `mediaId`; media not referenced by any item are deleted after a while.
 */

import { defineEndpoint, jsonHeaders, path, type NoParams } from "../endpoint.ts";
import type { MediaCategory, MediaDetails, UrlString } from "../items/types.ts";
import type { RequestDescriptor } from "../request.ts";

export type MediaParams = { mediaId: string };

/** Returns information about a media file. */
export const getMediaInfo = /* @__PURE__ */ defineEndpoint(
	(params: MediaParams): RequestDescriptor<MediaDetails> => {
		return { method: "GET", path: path`/api/media/info/${params.mediaId}`, responseType: "json" };
	},
);

/** Downloads a media file, with the file's mime type as blob type. */
export const getMediaFile = /* @__PURE__ */ defineEndpoint(
	(params: MediaParams): RequestDescriptor<Blob> => {
		return {
			method: "GET",
			path: path`/api/media/download/${params.mediaId}`,
			responseType: "blob",
			timeout: false,
		};
	},
);

/** Downloads the thumbnail of a media file, 404 when it has none (`hasThumbnail`). */
export const getMediaThumbnail = /* @__PURE__ */ defineEndpoint(
	(params: MediaParams): RequestDescriptor<Blob> => {
		return {
			method: "GET",
			path: path`/api/media/thumbnail/${params.mediaId}`,
			responseType: "blob",
			timeout: false,
		};
	},
);

export type UploadMediaParams = {
	file: Blob;
	/** Defaults to the file's name, for `File`s. */
	filename?: string;
};

/**
 * Uploads a media file. Requires the "contributor" role. The request body is `FormData`, so the
 * request descriptor is not serializable.
 */
export const uploadMedia = /* @__PURE__ */ defineEndpoint(
	(params: UploadMediaParams): RequestDescriptor<MediaDetails> => {
		const formData = new FormData();
		if (params.filename != null) formData.append("file", params.file, params.filename);
		else formData.append("file", params.file);
		return {
			method: "POST",
			path: "/api/media/upload/full",
			body: formData,
			responseType: "json",
			timeout: false,
			retries: 0,
		};
	},
);

export interface MediaUploadInfo {
	/** File name of the first chunk, missing when it had none. */
	filename?: string;
	mediaId: string;
	/** Mime type of the first chunk, missing when it had none. */
	mimeType?: string;
	nextChunkNo: number;
}

export type UploadMediaChunkParams = {
	chunk: Blob;
	/** Chunk number, starting at 0. */
	no: number;
} & (
	| {
			/**
			 * Name of the media file, sent with the first chunk. Defaults to the chunk's name, for
			 * `File`s, otherwise browsers send "blob". `completeMediaUpload` can override it.
			 */
			filename?: string;
			/** Omitted for the first chunk, which starts a new upload and returns the `mediaId`. */
			mediaId?: undefined;
	  }
	| {
			/** The API keeps the file name of the first chunk. */
			filename?: never;
			/** Returned for the first chunk. */
			mediaId: string;
	  }
);

/**
 * Uploads a chunk of a media file, for large files. Requires the "contributor" role. Finish with
 * `completeMediaUpload`. The API takes the media file's name and mime type from the first chunk
 * (its `filename`, and the `Blob`'s type). The request body is `FormData`, so the request
 * descriptor is not serializable.
 */
export const uploadMediaChunk = /* @__PURE__ */ defineEndpoint(
	(params: UploadMediaChunkParams): RequestDescriptor<MediaUploadInfo> => {
		const { chunk, filename, ...searchParams } = params;
		const formData = new FormData();
		if (filename != null) formData.append("chunk", chunk, filename);
		else formData.append("chunk", chunk);
		return {
			method: "POST",
			path: "/api/media/upload/chunk",
			searchParams,
			body: formData,
			responseType: "json",
			retries: 0,
			timeout: false,
		};
	},
);

/**
 * Completes a chunked upload, see `uploadMediaChunk`. Requires the "contributor" role. `filename`
 * overrides the file name of the first chunk, and is required (400 otherwise) when the first
 * chunk had none.
 */
export const completeMediaUpload = /* @__PURE__ */ defineEndpoint(
	(params: MediaParams & { filename?: string }): RequestDescriptor<MediaDetails> => {
		const { mediaId, ...searchParams } = params;
		return {
			method: "POST",
			path: path`/api/media/upload/complete/${mediaId}`,
			searchParams,
			responseType: "json",
			retries: 0,
		};
	},
);

/**
 * Registers a media file by URL, e.g. a video. Requires the "contributor" role. The API stores a
 * reference (`location`), not a copy, and generates a thumbnail where possible.
 *
 * When the connection to the URL is refused, the API responds with 204 and an empty body, so `data`
 * is `null` at runtime. It responds with 500 for an unknown host, and with 400 when the URL responds
 * with a client error (4xx), e.g. 404.
 *
 * @see https://github.com/SSHOC/sshoc-marketplace-backend/issues/660
 */
export const importMedia = /* @__PURE__ */ defineEndpoint(
	(params: { body: { sourceUrl: UrlString } }): RequestDescriptor<MediaDetails> => {
		return {
			method: "POST",
			path: "/api/media/upload/import",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/* ================================================================================================
 * Media sources, i.e. services media can be imported from, e.g. "youtube".
 * ============================================================================================== */

export interface MediaSource {
	code: string;
	mediaCategory: MediaCategory;
	ord: number;
	serviceUrl: UrlString;
}

export interface MediaSourceInput {
	code: string;
	mediaCategory: MediaCategory;
	ord?: number;
	serviceUrl: UrlString;
}

export type MediaSourceParams = { code: string };

/** Lists all media sources. */
export const getMediaSources = /* @__PURE__ */ defineEndpoint(
	(_params: NoParams): RequestDescriptor<Array<MediaSource>> => {
		return { method: "GET", path: "/api/media-sources", responseType: "json" };
	},
);

/** Returns a media source. */
export const getMediaSource = /* @__PURE__ */ defineEndpoint(
	(params: MediaSourceParams): RequestDescriptor<MediaSource> => {
		return { method: "GET", path: path`/api/media-sources/${params.code}`, responseType: "json" };
	},
);

/** Creates a media source. Requires the "moderator" role. */
export const createMediaSource = /* @__PURE__ */ defineEndpoint(
	(params: { body: MediaSourceInput }): RequestDescriptor<MediaSource> => {
		return {
			method: "POST",
			path: "/api/media-sources",
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
			retries: 0,
		};
	},
);

/** Updates a media source. Requires the "moderator" role. */
export const updateMediaSource = /* @__PURE__ */ defineEndpoint(
	(params: MediaSourceParams & { body: MediaSourceInput }): RequestDescriptor<MediaSource> => {
		return {
			method: "PUT",
			path: path`/api/media-sources/${params.code}`,
			body: params.body,
			headers: jsonHeaders,
			responseType: "json",
		};
	},
);

/** Deletes a media source. Requires the "moderator" role. */
export const deleteMediaSource = /* @__PURE__ */ defineEndpoint(
	(params: MediaSourceParams): RequestDescriptor<undefined> => {
		return {
			method: "DELETE",
			path: path`/api/media-sources/${params.code}`,
			responseType: "void",
		};
	},
);
