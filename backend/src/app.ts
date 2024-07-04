import pkg from "connect-pg-simple";
import cors from "cors";
import express, { Request, Response } from "express";
import session, { SessionOptions, Store } from "express-session";
import path from "path";
import process from "process";
import { fileURLToPath } from "url";
import apiRoutes from "./routes/api.js";
import { app_db } from "./services/db.js";
import apiLimiter from "./utils/rateLimiter.js";

const pgSession = pkg(session);

const app = express() as express.Application;

app.set("port", process.env.PORT || 8081);

/**
 * Middleware
 */
app.use(apiLimiter);
// define middleware body parser
app.use(express.json({ limit: "2mb" }));
// define cors header
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE", "PATCH"],
  }),
);

/**
 * define session options
 */
if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET === "changeme") {
  console.error("Please set SESSION_SECRET environment variable!");
}
const sessionOptions: SessionOptions = {
  store: new (pgSession as unknown as { new (options: any): Store })({
    pool: app_db, // Verwendet den bestehenden Pool
    tableName: "sessions", // Optional: Tabellenname (Standard: 'session')
  }),
  secret: process.env.SESSION_SECRET || "your-default-secret", // Wird nicht verwendet, da jede Session ihr eigenes Secret hat
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }, // 1 Tage
};

/**
 * Static React files.
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let staticPath;

if (app.get("env") === "development") {
  staticPath = path.join(__dirname, "..", "..", "frontend", "dist");
} else {
  staticPath = path.join(__dirname, "public");

  if (sessionOptions.cookie) {
    sessionOptions.cookie.secure = true;
  }
}

app.use(session(sessionOptions));
app.use(express.static(staticPath, { maxAge: 1000 * 60 * 60 * 24 /* 1 day */ }));

/**
 * APP Routes
 */
app.use("/api/", apiRoutes);

// Serve Catch All for React Router
app.get("*", (_req: Request, res: Response) => {
  res.sendFile(path.join(staticPath, "index.html"));
});

export default app;
