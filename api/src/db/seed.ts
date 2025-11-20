import fs from "fs";
import path from "path";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import dotenv from "dotenv";
import { splitTextToPages } from "../utils/splitTextToPages";

dotenv.config();

async function seed() {
	const dbPath = process.env.DB_PATH || "./src/db/libraryDB.sqlite";
	const pageSize = Number(process.env.PAGE_CHUNK_SIZE || 1000);
	const db = await open({ filename: dbPath, driver: sqlite3.Database });
	await db.exec("PRAGMA foreign_keys = ON;");

	console.log("Seeding:", dbPath);

	await db.exec("DELETE FROM pages; DELETE FROM books; VACUUM;");

	const rawDir = path.resolve(__dirname, "raw");
	const booksPath = path.join(rawDir, "books.json");

	if (!fs.existsSync(booksPath)) {
		throw new Error(`Not found: ${booksPath}`);
	}

	const books = JSON.parse(fs.readFileSync(booksPath, "utf8"));

	for (const book of books) {
		const contentPath = path.join(rawDir, "content", `${book.id}.txt`);

		if (!fs.existsSync(contentPath)) {
			console.warn(`Not found content for ${book.title} (${book.id})`);
			continue;
		}

		const content = fs.readFileSync(contentPath, "utf8");
		const pages = splitTextToPages(content, pageSize);

		const { lastID: bookId } = await db.run(
			`INSERT INTO books (title, author, description, total_pages, created_at, updated_at)
       VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))`,
			[book.title, book.author, book.description || null, pages.length]
		);

		for (let i = 0; i < pages.length; i++) {
			await db.run(
				`INSERT INTO pages (book_id, page_number, content_text)
         VALUES (?, ?, ?)`,
				[bookId, i + 1, pages[i]]
			);
		}
		console.log(`Seeded book: ${book.title} (${pages.length} pages)`);
	}

	await db.close();
	console.log("Seed completed.");
}

seed().catch((err) => {
	console.error("Seed error:", err);
	process.exit(1);
});
