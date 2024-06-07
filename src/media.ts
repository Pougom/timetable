import express, { Request, Response } from "express";
import multer from "multer";

import { app_db } from "./db.js";
import { authMiddleware } from "./index.js";
import { checkName } from "./utils/validation.js";

const upload = multer({ storage: multer.memoryStorage() });

interface MulterRequest extends Request {
  file?: Express.Multer.File;
  body: {
    displayOption: string;
    mediaName: string;
  };
}

export function mediaRoutes(app: express.Application) {
  app.post("/media", authMiddleware, upload.single("file"), async (req: MulterRequest, res: Response) => {
    try {
      const { displayOption, mediaName } = req.body;
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      const fileBuffer = file.buffer;
      const fileName = file.originalname;
      const fileType = file.mimetype;

      if (!displayOption || !fileBuffer || !fileName || !fileType) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      if (checkName(mediaName)) {
        return res.status(400).json({ message: `Invalid media name: ${checkName(mediaName)}` });
      }

      await app_db.query(
        `
        INSERT INTO media (name, file_name, file_type, file_data, display_option) 
        VALUES ($1, $2, $3, $4, $5)`,
        [mediaName, fileName, fileType, fileBuffer, displayOption]
      );
      res.status(200).send("File uploaded successfully");
    } catch (err: any) {
      if (err.code === "23505") {
        return res.status(403).json({ message: "Media Name already exists" });
      } else {
        console.error("Error saving Media:", err);
        res.status(500).json({ message: "Unknown Server error" });
      }
    }
  });

  app.get("/media", async (_req: Request, res: Response) => {
    try {
      const result = await app_db.query("SELECT id, name, file_name, file_type, display_option, created_at FROM media");
      res.json(result.rows);
    } catch (err) {
      console.error("Error querying media list:", err);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/media/:id", async (req: Request, res: Response) => {
    if (!req.params.id) {
      return res.status(401).json({ message: "Please provide an ID." });
    }
    const mediaId = parseInt(req.params.id, 10);

    if (isNaN(mediaId)) {
      return res.status(400).json({ message: "Invalid media ID" });
    }

    try {
      const query = "SELECT * FROM media WHERE id = $1";
      const result = await app_db.query(query, [mediaId]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Media not found" });
      }

      const media = result.rows[0];
      res.setHeader("content-type", media.file_type);
      res.setHeader("content-disposition", `attachment; filename=${media.file_name}`);
      res.setHeader("file-name", media.file_name);
      res.send(media.file_data);
    } catch (error) {
      console.error("Error fetching media:", error);
      res.status(500).json({ message: "Error fetching media" });
    }
  });

  app.delete("/media/:id", authMiddleware, async (req: Request, res: Response) => {
    if (!req.params.id) {
      return res.status(401).json({ message: "Please provide an ID." });
    }
    const mediaId = parseInt(req.params.id, 10);

    if (isNaN(mediaId)) {
      return res.status(400).json({ message: "Invalid media ID" });
    }

    try {
      const query = "DELETE FROM media WHERE id = $1";
      await app_db.query(query, [mediaId]);
      res.status(200).json({ message: "Media deleted successfully" });
    } catch (error) {
      console.error("Error deleting media:", error);
      res.status(500).json({ message: "Error deleting media" });
    }
  });
}
