import { pool } from "../../db/config";

export const findAllBookmarks = async () => {
  const res = await pool.query("SELECT * FROM bookmarks");
  console.log(res.rows);
  return res.rows ?? null;
};

export const findAllBookmarksWithTags = async () => {
  const res = await pool.query(
    "SELECT b.*, COALESCE(jsonb_agg( jsonb_build_object('id', t.id, 'name', t.name) ORDER BY t.name) FILTER (WHERE t.id IS NOT NULL), '[]') as tags FROM bookmarks b LEFT JOIN bookmark_tags bt ON b.id=bt.bookmark_id LEFT JOIN tags t ON t.id=bt.tag_id GROUP BY b.id",
  );
  console.log(res.rows);
  return res.rows ?? null;
};

export const findBookmarkById = async (id: Number) => {
  const res = await pool.query(`SELECT * FROM bookmarks WHERE id=$1`, [id]);
  return res.rows[0] ?? null;
};

export const findBookmarkByName = async (title: String) => {
  try {
    const res = await pool.query(
      `SELECT * FROM bookmarks WHERE title ILIKE $1`,
      [`%${title}%`],
    );
    return res.rows;
  } catch (error) {
    throw error;
  }
};

export const createBookmark = async (title: string, url: string) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const res = await client.query(
      `INSERT INTO bookmarks (title, url) VALUES ($1, $2) RETURNING *`,
      [title, url],
    );
    await client.query("COMMIT");
    return res.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

export const addTag = async (bookmark_id: Number, tag_id: Number) => {
  try {
    const res = await pool.query(
      `INSERT INTO bookmark_tags (bookmark_id, tag_id) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING *`,
      [bookmark_id, tag_id],
    );
    return res.rows[0];
  } catch (error) {
    throw error;
  }
};

export const removeTag = async (bookmark_id: Number, tag_id: Number) => {
  try {
    const res = await pool.query(
      `DELETE FROM bookmark_tags WHERE bookmark_id=$1 AND tag_id=$2`,
      [bookmark_id, tag_id],
    );
    return res.rowCount;
  } catch (error) {
    throw error;
  }
};

export const deleteBookmark = async (bookmark_id: Number) => {
  try {
    const res = await pool.query(`DELETE FROM bookmarks WHERE id=$1`, [
      bookmark_id,
    ]);
    return res.rowCount;
  } catch (error) {
    throw error;
  }
};

export const updateBookmark = async (
  bookmark_id: Number,
  title: string,
  url: string,
) => {
  try {
    const res = await pool.query(
      `UPDATE bookmarks SET title=$2, url=$3 WHERE id=$1 RETURNING *`,
      [bookmark_id, title, url],
    );
    return res.rows[0];
  } catch (error) {
    throw error;
  }
};
