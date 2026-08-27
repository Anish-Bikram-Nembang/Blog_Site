import { Pool, PoolClient } from "pg";

export type Queryable = PoolClient | Pool;
