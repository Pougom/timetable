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
export {app_db, splan_db};

/**
 * Execute a SQL file
 * @param {string} filePath
 * @returns {Promise<pg.QueryResult>} The result of the query
 */
async function executeSqlFile(filePath) {
  const migrationSQL = fs.readFileSync(filePath, "utf-8");
  const res = await app_db.query(migrationSQL);
  return res;
}

/**
 * Checks if a table has entrys
 * @param {string} tableName that will be checked
 * @returns {Promise<boolean>} True if the table has data, false otherwise
 */
async function tableHasData(tableName) {
  try {
    const res = await app_db.query(`SELECT COUNT(*) FROM ${tableName}`);
    return res.rows[0].count > 0;
  } catch (err) {
    console.error(`Error checking data in table ${tableName}:`, err);
    return false;
  }
}

async function initTables() {
  try {
    const res = await executeSqlFile("db/app_db-tables.init.sql");
    if (res.command === "CREATE") {
      console.log("Tables initialized.");
      return true;
    } else {
      console.log("Tables already exist. Skipping table initialization.");
      return false;
    }
  } catch (err) {
    throw new Error("Error initializing tables:", err);
  }
}

async function initData() {
  try {
    const tablesToCheck = ["courses", "timetable", "users"];
    let tablesHaveData = false;

    for (const table of tablesToCheck) {
      if (await tableHasData(table)) {
        tablesHaveData = true;
        break;
      }
    }

    if (!tablesHaveData) {
      await executeSqlFile("db/app_db-data.init.sql");
      console.log("Default Data initialized");

      await executeSqlFile("db/app_db-test.init.sql");
      console.log("Test Data initialized");
    } else {
      console.log("Tables already contain data. Skipping data initialization.");
    }
  } catch (err) {
    throw new Error("Error initializing Data:", err);
  }
}

export async function initDB() {
  try {
    await initTables();
    await initData();
  } catch (err) {
    console.error(err);
  }
}
