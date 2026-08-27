import dotenv from "dotenv";

dotenv.config();

interface Config {
  adminId: string;
  port: number;
  saltRounds: number;

  jwtSecret: string;
  jwtRefreshSecret: string;

  postgresUser: string;
  postgresPassword: string;
  postgresPort: number;
  postgresHost: string;
  postgresDatabase: string;
  postgresMaxConnections: number;

  testPostgresUri: string;
}
const config: Config = {
  adminId: String(process.env.ADMIN_ID),
  port: Number(process.env.PORT) || 3000,
  saltRounds: Number(process.env.SALT_ROUNDS) || 10,

  testPostgresUri: String(process.env.TEST_POSTGRES_URI),

  jwtSecret: String(process.env.JWT_SECRET),
  jwtRefreshSecret: String(process.env.JWT_REFRESH_SECRET),

  postgresUser: process.env.POSTGRES_USER || 'postgres',
  postgresPassword: process.env.POSTGRES_PASSWORD || 'password',
  postgresPort: Number(process.env.POSTGRES_PORT) || 5432,
  postgresHost: process.env.POSTGRES_HOST || "localhost",
  postgresDatabase: process.env.POSTGRES_DATABASE || "blog",
  postgresMaxConnections: Number(process.env.POSTGRES_MAX_CONNECTIONS) || 20,

}

export default config;
