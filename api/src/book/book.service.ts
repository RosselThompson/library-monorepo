import { DEFAULT_PAGE, DEFAULT_SIZE } from "../common/constants/pagination";
import { RendererFactory } from "../common/helpers/format-render/render-factory";
import { BadRequestError, NotFoundError } from "../common/helpers/http-reponses/http-errors";
import { paginateData } from "../common/helpers/paginateData";
import { PaginationMeta } from "../common/interfaces/pagination-meta.interface";
import { BookRepository } from "./book.repository";
import { BookDTO } from "./dto/book.dto";
import { PageDTO } from "./dto/page.dto";

export class BookService {
	private repo = new BookRepository();
	private rendererFactory = new RendererFactory();

	async findAll(
		pageQuery: string | string[] | undefined,
		sizeQuery: string | string[] | undefined
	): Promise<PaginationMeta<BookDTO>> {
		const page = Number(pageQuery) || DEFAULT_PAGE;
		const size = Number(sizeQuery) || DEFAULT_SIZE;

		const { items, total } = await this.repo.findAll(page, size);

		return paginateData(items, total, page, size);
	}

	async findById(idParam: string | string[] | undefined): Promise<BookDTO> {
		const id = Number(idParam);
		if (isNaN(id) || id <= 0) throw new BadRequestError("Invalid book Id");

		const book = await this.repo.findById(id);
		if (!book) throw new NotFoundError("Book not found");

		return book;
	}

	async findPage(
		bookId: number,
		pageIndex: number,
		format: string
	): Promise<PageDTO> {
		const book = await this.findById(bookId.toString());
		if (!book) throw new NotFoundError("Book not found");

		if (pageIndex < 1 || pageIndex > book.total_pages) {
			throw new BadRequestError("Page index out of bounds");
		}

		const page = await this.repo.findPage(bookId, pageIndex);
		if (!page) throw new NotFoundError("Page not found");

		const renderer = this.rendererFactory.get(format);

		const pageResponse: PageDTO = {
			content: renderer.render(page.content_text),
			contentType: renderer.contentType(),
		};

		return pageResponse;
	}
}
