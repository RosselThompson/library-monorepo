import { BookDTO } from "./dto/book.dto";
import { withDb } from "../db/db";

export class BookRepository {
	async findAll(
		page: number,
		limit: number
	): Promise<{ items: BookDTO[]; total: number }> {
		const offset = (page - 1) * limit;

		const result = await withDb(async (db) => {
			const items = await db.all<BookDTO[]>(
				`SELECT id, title, author, description, total_pages
           FROM books
          ORDER BY id ASC
          LIMIT ? OFFSET ?`,
				[limit, offset]
			);

			const totalRow = await db.get<{ total: number }>(
				`SELECT COUNT(1) as total FROM books`
			);
			const total = totalRow?.total || 0;

			return { items, total };
		});

		return result;
	}

	async findById(id: number): Promise<BookDTO | null> {
		return withDb(async (db) => {
			const book = await db.get(
				`SELECT id, title, author, description, total_pages
           FROM books
          WHERE id = ?`,
				[id]
			);
			return book || null;
		});
	}

	async findPage(
		bookId: number,
		pageNumber: number
	): Promise<{ content_text: string } | null> {
		return withDb(async (db) => {
			const text = await db.get<{ content_text: string }>(
				`SELECT content_text
           FROM pages
          WHERE book_id = ? AND page_number = ?`,
				[bookId, pageNumber]
			);
			return text || null;
		});
	}
}
