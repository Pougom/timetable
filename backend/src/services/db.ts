import fs from "fs";
import pg from "pg";
import AuthenticatedRequest from "src/types/AuthenticatedRequest.js";
import { isAdmin } from "./userservice.js";

const { Pool } = pg;

const app_db: pg.Pool = new Pool({
  user: process.env.DB_APP_USER,
  host: process.env.DB_APP_HOST,
  database: process.env.DB_APP_NAME,
  password: process.env.DB_APP_PASS,
  port: Number(process.env.DB_APP_PORT),
});
const splan_db: pg.Pool = new Pool({
  user: process.env.DB_SPLAN_USER,
  host: process.env.DB_SPLAN_HOST,
  database: process.env.DB_SPLAN_NAME,
  password: process.env.DB_SPLAN_PASS,
  port: Number(process.env.DB_SPLAN_PORT),
});

export { app_db, splan_db };

/**
 * Execute a SQL file
 * @param {pg.Pool} pg_pool pool to execute the SQL file
 * @param {string} filePath is the path to the SQL file
 * @returns {Promise<pg.QueryResult>} The result of the query
 * @throws {Error} If the file could not be read or the query could not be executed
 */
export async function executeSqlFile(pg_pool: pg.Pool, filePath: string): Promise<pg.QueryResult | undefined> {
  try {
    const migrationSQL = fs.readFileSync(filePath, "utf-8");
    const res = await pg_pool.query(migrationSQL);
    return res;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Error executing "${filePath}" file: ${err.message}`);
    }
    throw new Error(`Error executing "${filePath}" file: ${err}`);
  }
}

/**
 * Checks if a table has entries
 * @param {string} tableName that will be checked
 * @returns {Promise<boolean>} True if the table has data, false otherwise
 */
export async function tableHasData(tableName: string) {
  try {
    // Check if the table exists
    const tableExistsRes = await app_db.query(
      `
      SELECT EXISTS (
        SELECT 1
        FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = $1
      )
    `,
      [tableName]
    );

    const tableExists = tableExistsRes.rows[0].exists;

    if (!tableExists) {
      return false;
    }

    // Check if the table has data
    const res = await app_db.query(`SELECT COUNT(*) FROM ${tableName}`);
    return res.rows[0].count > 0;
  } catch (err) {
    console.error(`Error checking data in table ${tableName}:`, err);
    return false;
  }
}

export async function checkAppDBConnection(req: AuthenticatedRequest) {
  let available = null;
  const client = await app_db.connect();
  const startTime = Date.now();
  let endTime: number;
  try {
    await client.query("SELECT 1");
    available = true;
  } catch (err) {
    available = false;
    console.error("Error connecting to database:", err);
  } finally {
    await client.release();
    endTime = Date.now();
  }
  const latency = endTime - startTime;
  if (await isAdmin(Number(req.session.userId))) {
    return {
      available: available,
      latency: latency,
      name: process.env.DB_APP_NAME,
      port: process.env.DB_APP_PORT,
      host: process.env.DB_APP_HOST,
      user: process.env.DB_APP_USER,
    };
  } else {
    return {
      available: available,
      latency: latency,
      name: null,
      port: null,
      host: null,
      user: null,
    };
  }
}

export async function checkSplanDBConnection(req: AuthenticatedRequest) {
  let available = null;
  const client = await splan_db.connect();
  const startTime = Date.now();
  let endTime: number;
  try {
    await client.query("SELECT 1");
    available = true;
  } catch (err) {
    available = false;
    console.error("Error connecting to database:", err);
  } finally {
    await client.release();
    endTime = Date.now();
  }
  const latency = endTime - startTime;

  if (await isAdmin(Number(req.session.userId))) {
    return {
      available: available,
      latency: latency,
      name: process.env.DB_SPLAN_NAME,
      port: process.env.DB_SPLAN_PORT,
      host: process.env.DB_SPLAN_HOST,
      user: process.env.DB_SPLAN_USER,
    };
  } else {
    return {
      available: available,
      latency: latency,
      name: null,
      port: null,
      host: null,
      user: null,
    };
  }
}
