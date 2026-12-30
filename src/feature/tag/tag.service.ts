import { pool } from "../../db/config";

export const createTag = async (name: string) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const res = await client.query(
      `INSERT INTO tags (name) VALUES ($1) RETURNING *`,
      [name],
    );
    await client.query("COMMIT");
    return res.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const deleteTag = async (tag_id: Number) => {
  try {
    const res = await pool.query(`DELETE FROM tags WHERE id = $1`, [tag_id]);
    return res.rowCount;
  } catch (error) {
    throw error;
  }
};

export const findTagByName = async (name: String) => {
  try {
    const res = await pool.query(`SELECT * FROM tags WHERE name ILIKE $1`, [
      `%${name}%`,
    ]);
    return res.rows[0] ?? null;
  } catch (error) {
    throw error;
  }
};

export const findAllTag = async () => {
  try {
    const res = await pool.query(`SELECT * FROM tags`);
    return res.rows ?? null;
  } catch (error) {
    throw error;
  }
};
