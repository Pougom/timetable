import pg from "pg";
import fs from "fs";

const { Pool } = pg;

const app_db = new Pool({
  user: process.env.DB_APP_USER,
  host: process.env.DB_APP_HOST,
  database: process.env.DB_APP_NAME,
  password: process.env.DB_APP_PASS,
  port: process.env.DB_APP_PORT,
});
const splan_db = new Pool({
  user: process.env.DB_SPLAN_USER,
  host: process.env.DB_SPLAN_HOST,
  database: process.env.DB_SPLAN_NAME,
  password: process.env.DB_SPLAN_PASS,
  port: process.env.DB_SPLAN_PORT,
});

export { app_db, splan_db };

/**
 * Execute a SQL file
 * @param {pg.Pool} pg_pool pool to execute the SQL file
 * @param {string} filePath is the path to the SQL file
 * @returns {Promise<pg.QueryResult>} The result of the query
 * @throws {Error} If the file could not be read or the query could not be executed
 */
export async function executeSqlFile(pg_pool, filePath) {
  try {
    const migrationSQL = fs.readFileSync(filePath, "utf-8");
    const res = await pg_pool.query(migrationSQL);
    return res;
  } catch (err) {
    throw new Error(`Error executing "${filePath}" file:`, err);
  }
}

/**
 * Checks if a table has entries
 * @param {string} tableName that will be checked
 * @returns {Promise<boolean>} True if the table has data, false otherwise
 */
export async function tableHasData(tableName) {
  try {
    // Check if the table exists
    const tableExistsRes = await app_db.query(`
      SELECT EXISTS (
        SELECT 1
        FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = $1
      )
    `, [tableName]);
    
    const tableExists = tableExistsRes.rows[0].exists;
    
    if (!tableExists) {
      console.log(`Table ${tableName} does not exist`);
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
