import { ServerResponse } from "http";
import { HttpError, InternalServerError } from "./http-errors";

export function sendResponse(
	res: ServerResponse,
	status: number,
	body: unknown,
	contentType?: string,
) {
	const defaultContentType = "application/json; charset=utf-8";
	res.writeHead(status, { "Content-Type": contentType || defaultContentType });
	res.end(JSON.stringify(body));
}

export function handleControllerError(
	res: ServerResponse,
	err: HttpError | Error,
) {
	if (err instanceof HttpError) {
		return sendResponse(res, err.status, {
			message: err.message,
			timestamp: new Date().toISOString(),
		});
	}
	const e = err as Error;
	const internal = new InternalServerError("Unexpected error");
	return sendResponse(res, internal.status, {
		message: internal.message,
		timestamp: new Date().toISOString(),
	});
}
