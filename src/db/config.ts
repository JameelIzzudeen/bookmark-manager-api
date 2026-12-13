import { Pool } from "pg";

const connectionString = process.env.DATABASE_CONNECTION_STRING;

export const pool = new Pool({
  connectionString,
});

export const checkDbConnection = async () => {
  await pool.query("SELECT 1");
  return true;
};
