import { IncomingMessage, ServerResponse } from "http";
import url from "url";
import { BookController } from "./book/book.controller";
import { PageFormatEnum } from "./common/enum/page-format.enum";
import {
	handleControllerError,
	sendResponse,
} from "./common/helpers/http-reponses/http-responses";
import { NotFoundError } from "./common/helpers/http-reponses/http-errors";

const bookController = new BookController();

export async function router(req: IncomingMessage, res: ServerResponse) {
	const parsed = url.parse(req.url || "", true);
	const path = (parsed.pathname || "").replace(/\/+$/, "") || "/";
	const bookIdMatch = path.match(/^\/book\/(\d+)$/);
	const bookPageMatch = path.match(
		/^\/book\/(\d+)\/page\/(\d+)(?:\/([^/]+))?$/
	);

	try {
		if (req.method === "GET" && path === "/health") {
			sendResponse(res, 200 , { uptime: process.uptime() });
			return;
		}

		if (req.method === "GET" && path === "/book") {
			await bookController.findAll(req, res);
			return;
		}

		if (req.method === "GET" && bookIdMatch) {
			const [, id] = bookIdMatch;
			await bookController.findById(req, res, id);
			return;
		}

		if (req.method === "GET" && bookPageMatch) {
			const [, id, idx, fmt] = bookPageMatch;
			const format = fmt || PageFormatEnum.TXT;
			await bookController.findPage(req, res, Number(id), Number(idx), format);
			return;
		}

		throw new NotFoundError("Not found resource");

	} catch (e) {
		handleControllerError(res, e as Error);
	}
}
