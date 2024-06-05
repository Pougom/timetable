import express, { Request, Response } from "express";
import multer from "multer";

import { authMiddleware } from "../index.js";
import { app_db } from "./db.js";
import { checkName } from "./utils/validation.js";

// Multer-Einstellungen für das Hochladen von Dateien im Speicher
const upload = multer({ storage: multer.memoryStorage() });

// Definition der Schnittstellen für Multer-Datei und den Anfragekörper
interface MulterRequest extends Request {
  file: {
    buffer: Buffer;
    originalname: string;
    mimetype: string;
  };
  body: {
    displayOption: string;
    mediaName: string;
  };
}

// Definition der Routen für Medien-Uploads und -Verwaltung
export function mediaRoutes(app: express.Application) {
  app.post("/media", authMiddleware, upload.single("file"), async (req: MulterRequest, res: Response) => {
    try {
      const { displayOption, mediaName } = req.body;
      const fileBuffer = req.file.buffer;
      const fileName = req.file.originalname;
      const fileType = req.file.mimetype;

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

  app.get("/media", async (req: Request, res: Response) => {
    try {
      const result = await app_db.query("SELECT id, name, file_name, file_type, display_option, created_at FROM media");
      res.json(result.rows);
    } catch (err) {
      console.error("Error querying media list:", err);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/media/:id", async (req: Request, res: Response) => {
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
