import { pool } from "./config";

export const testDBConnection = async () => {
  return await pool.query("SELECT NOW()");
};
