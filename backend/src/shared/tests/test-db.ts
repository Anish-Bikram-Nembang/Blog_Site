import fs from "fs/promises";
import { Pool } from "pg";

const { databaseUri } = JSON.parse(
  await fs.readFile("./test-db-uri.json", "utf-8")
);

export const pool = new Pool({
  connectionString: databaseUri
})
