import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_APP_USER,
  host: process.env.DB_APP_HOST,
  database: process.env.DB_APP_NAME,
  password: process.env.DB_APP_PASS,
  port: process.env.DB_APP_PORT,
});

export default pool;
