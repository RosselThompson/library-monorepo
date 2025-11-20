import fs from "fs";
import path from "path";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import dotenv from "dotenv";

dotenv.config();

async function run() {
  const dbPath = process.env.DB_PATH || "./src/db/libraryDB.sqlite";
  console.log("Database path:", dbPath);
  const db = await open({ filename: dbPath, driver: sqlite3.Database });
  const migration = "001_init.sql";

  const migrationPath = path.resolve(__dirname, "migrations", migration);
  const sql = fs.readFileSync(migrationPath, "utf8");

  console.log(`Running migration: ${migration}`);
  await db.exec(sql);

  await db.close();
  console.log("Database initialized:", dbPath);
}

run().catch(err => {
  console.error("Migration error:", err);
  process.exit(1);
});
