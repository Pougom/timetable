import express, { Request, Response } from "express";
import { app_db } from "../services/db.js";

const router = express.Router();

// Route für die Abfrage der Daten
router.get("/today", async (_req: Request, res: Response): Promise<void> => {
  try {
    const query = `
        SELECT a.start_time,
            a.end_time,
            c.name,
            c.lecturer,
            c.teaching_semester,
            c.room,
            c.extended_info
        FROM appointments a
                JOIN courses c ON a.course_id = c.id
        WHERE  DATE(a.start_time) = current_date
        ORDER BY start_time, c.name;
      `;

    const data = await app_db.query(query);

    res.json(data.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
