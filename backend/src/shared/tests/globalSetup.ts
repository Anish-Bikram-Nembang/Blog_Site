import { PostgreSqlContainer } from "@testcontainers/postgresql"
import fs from 'fs/promises';

const container = await new PostgreSqlContainer("postgres:17")
  .withDatabase("testdb")
  .withUsername("testuser")
  .withPassword("testpass")
  .start();

const connectionString = container.getConnectionUri();

await fs.writeFile("./test-db-uri.json", JSON.stringify({
  databaseUri: connectionString
}));

