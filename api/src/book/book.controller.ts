import { IncomingMessage, ServerResponse } from "http";
import url from "url";
import { BookService } from "./book.service";
import {
	handleControllerError,
	sendResponse,
} from "../common/helpers/http-reponses/http-responses";

export class BookController {
	private service = new BookService();

	async findAll(req: IncomingMessage, res: ServerResponse) {
		const parsed = url.parse(req.url || "", true);
		const { page, size } = parsed.query;

		const data = await this.service.findAll(page, size);
		sendResponse(res, 200, data);
	}

	async findById(req: IncomingMessage, res: ServerResponse, id: string) {
		try {
			const data = await this.service.findById(id);
			sendResponse(res, 200, data);
		} catch (e) {
			handleControllerError(res, e as Error);
		}
	}

	async findPage(
		req: IncomingMessage,
		res: ServerResponse,
		bookId: number,
		pageIndex: number,
		format: string
	) {
		try {
			const data = await this.service.findPage(bookId, pageIndex, format);
			sendResponse(res, 200, data.content, data.contentType);
		} catch (e) {
			handleControllerError(res, e as Error);
		}
	}
}
