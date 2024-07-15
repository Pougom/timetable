import { Router } from "express";
import pkg from "pg";
import { app_db } from "../services/db.js";

const { DatabaseError } = pkg;

const router = Router();

router.post("/", async (req, res) => {
  const { key, value, type, description } = req.body;

  if (!key || !value) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    let response;
    if (!type) {
      response = await app_db.query("INSERT INTO settings (key, value, description) VALUES ($1, $2, $3)", [
        key,
        value,
        description,
      ]);
    } else {
      response = await app_db.query("INSERT INTO settings (key, value, type, description) VALUES ($1, $2, $3, $4)", [
        key,
        value,
        type,
        description,
      ]);
    }

    if (response.rowCount === 0) {
      return res.status(500).json({ message: "Failed to create setting" });
    }

    res.json({ message: "Setting created", data: response.rows[0] });
  } catch (err) {
    if (err instanceof DatabaseError) {
      if (err?.code === "23505") {
        return res.status(409).json({ message: "Setting already exists" });
      }
    }
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/", async (_req, res) => {
  try {
    const result = await app_db.query("SELECT * FROM settings");

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Setting not found" });
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:key", async (req, res) => {
  const key = req.params.key;

  try {
    const result = await app_db.query("SELECT * FROM settings WHERE key = $1", [key]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Setting not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/:key", async (req, res) => {
  const key = req.params.key;
  const { value, type, description } = req.body;

  if (!value && !type && !description) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  const client = await app_db.connect();
  try {
    await client.query("BEGIN");

    const result = await client.query("SELECT * FROM settings WHERE key = $1", [key]);

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Setting not found" });
    }

    const response = await client.query(
      "UPDATE settings SET value = COALESCE($1, value), type = COALESCE($2, type), description = COALESCE($3, description) WHERE key = $4 RETURNING *",
      [value, type, description, key],
    );
    if (response.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(500).json({ message: "Nothing updated." });
    }

    await client.query("COMMIT");
    res.json({ message: "Setting updated", data: response.rows[0] });
  } catch (err) {
    await client.query("ROLLBACK");

    console.error(err);
    res.status(500).json({ message: "Server error" });
  } finally {
    if (client) {
      client.release();
    }
  }
});

router.delete("/:key", async (req, res) => {
  const key = req.params.key;

  try {
    const result = await app_db.query("DELETE FROM settings WHERE key = $1", [key]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Setting not found" });
    }

    res.json({ message: "Setting deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
