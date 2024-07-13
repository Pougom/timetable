import { Router } from "express";
import { app_db } from "../services/db.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const result = await app_db.query("SELECT * FROM locations");

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No locations found" });
    }

    res.json(result.rows as Location[]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
