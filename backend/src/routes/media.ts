import express, { Request, Response } from "express";
import multer from "multer";
import { authMiddleware } from "../auth.js";
import { app_db } from "../services/db.js";
import Media from "../types/Media.js";
import { checkName } from "../utils/validation.js";

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

interface MulterRequest extends Request {
  file?: Express.Multer.File;
  body: {
    displayOption: string;
    mediaName: string;
    duration: number;
    useGlobalDuration: boolean;
  };
}

router.post("/", authMiddleware, upload.single("file"), async (req: MulterRequest, res: Response) => {
  try {
    const { displayOption, mediaName, duration, useGlobalDuration } = req.body;
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const fileBuffer = file.buffer;
    const fileName = file.originalname;
    const fileType = file.mimetype;

    if (!displayOption || !mediaName || !fileBuffer || !fileName || !fileType || !useGlobalDuration) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    if (checkName(mediaName)) {
      return res.status(400).json({ message: `Invalid media name: ${checkName(mediaName)}` });
    }

    await app_db.query(
      `
        INSERT INTO media (name, file_name, file_type, file_data, duration, use_global_duration, display_option) 
        VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [mediaName, fileName, fileType, fileBuffer, duration, useGlobalDuration, displayOption],
    );
    res.status(200).json({ message: "File uploaded successfully" });
  } catch (err: any) {
    if (err.code === "23505") {
      return res.status(403).json({ message: "Media Name already exists" });
    } else {
      console.error("Error saving Media:", err);
      res.status(500).json({ message: "Unknown Server error" });
    }
  }
});

router.get("/", async (_req: Request, res: Response) => {
  try {
    const result = await app_db.query(
      `
SELECT id, name,file_name, file_type, use_global_duration, duration, display_option, created_at
FROM media m
ORDER BY m.id ASC;
      `,
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error querying media list:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  if (!req.params.id) {
    return res.status(401).json({ message: "Please provide an ID." });
  }
  const mediaId = parseInt(req.params.id, 10);

  if (isNaN(mediaId)) {
    return res.status(400).json({ message: "Invalid media ID" });
  }

  try {
    const result = await app_db.query(
      `
SELECT *
FROM media m
WHERE m.id = $1
ORDER BY m.id ASC;
    `,
      [mediaId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Media not found" });
    }

    const media = result.rows[0] as Media;
    res.setHeader("content-type", media.file_type);
    res.setHeader("content-disposition", `attachment; filename=${media.file_name}`);
    res.setHeader("file-name", media.file_name);
    res.send(media.file_data);
  } catch (error) {
    console.error("Error fetching media:", error);
    res.status(500).json({ message: "Error fetching media" });
  }
});

router.delete("/:id", authMiddleware, async (req: Request, res: Response) => {
  if (!req.params.id) {
    return res.status(401).json({ message: "Please provide an ID." });
  }
  const mediaId = parseInt(req.params.id, 10);
  if (isNaN(mediaId)) {
    return res.status(400).json({ message: "Invalid media ID" });
  }

  try {
    const response = await app_db.query("DELETE FROM media WHERE id = $1", [mediaId]);

    if (response.rowCount === 0) {
      return res.status(404).json({ message: "Media not found" });
    }

    res.status(200).json({ message: "Media deleted successfully" });
  } catch (error) {
    console.error("Error deleting media:", error);
    res.status(500).json({ message: "Error deleting media" });
  }
});

router.patch("/:id", authMiddleware, async (req: Request, res: Response) => {
  if (!req.params.id) {
    return res.status(401).json({ message: "Please provide an ID." });
  }
  const mediaId = parseInt(req.params.id, 10);
  if (isNaN(mediaId)) {
    return res.status(400).json({ message: "Invalid media ID" });
  }

  const { display_option, name, duration, use_global_duration } = req.body;

  if ((display_option && use_global_duration && name) === undefined) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  if (name && checkName(name)) {
    return res.status(400).json({ message: `Invalid media name: ${checkName(name)}` });
  }

  const client = await app_db.connect();
  try {
    await client.query("BEGIN");

    const result = await client.query("SELECT * FROM media WHERE id = $1", [mediaId]);
    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Media not found" });
    }
    const media = result.rows[0] as Media;

    const updates = [];
    if (display_option !== media.display_option)
      updates.push(client.query("UPDATE media SET display_option = $1 WHERE id = $2", [display_option, mediaId]));
    if (name !== media.name) updates.push(client.query("UPDATE media SET name = $1 WHERE id = $2", [name, mediaId]));
    if (duration !== media.duration)
      updates.push(client.query("UPDATE media SET duration = $1 WHERE id = $2", [duration, mediaId]));
    if (use_global_duration !== media.use_global_duration)
      updates.push(
        client.query("UPDATE media SET use_global_duration = $1 WHERE id = $2", [use_global_duration, mediaId]),
      );

    await Promise.all(updates);
    await client.query("COMMIT");
    res.status(200).json({ message: "File edit successfully" });
  } catch (err) {
    await client.query("ROLLBACK");
    if (err instanceof Error) {
      console.error(`Error updating media (${err.name}):`, err.message);
      res.status(500).json({ message: err.message });
    } else {
      console.error("Unknown Error:", err);
      res.status(500).json({ message: "Unknown error." });
    }
  } finally {
    client.release();
  }
});

export default router;
