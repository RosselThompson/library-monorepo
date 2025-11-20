import sqlite3 from "sqlite3";
import { open, type Database } from "sqlite";
import dotenv from "dotenv";

dotenv.config();

let dbPromise: Promise<Database<sqlite3.Database, sqlite3.Statement>> | null =
	null;

export function getDb() {
	if (!dbPromise) {
		console.log("Opening database connection...");
		dbPromise = open({
			filename: "./src/db/libraryDB.sqlite",
			driver: sqlite3.Database,
		});
	}
	return dbPromise;
}

export async function withDb<T>(
	fn: (db: Database<sqlite3.Database, sqlite3.Statement>) => Promise<T>
): Promise<T> {
	const db = await getDb();
	return fn(db);
}

process.on("SIGINT", async () => {
	console.log("Closing database connection...");
	if (dbPromise) {
		const db = await dbPromise;
		await db.close();
	}
	process.exit(0);
});
