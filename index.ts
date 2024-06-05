import pkg from "connect-pg-simple";
import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { login, logout, register, resetPassword } from "./src/auth.js";
import { courseRoutes } from "./src/course.js";
import { app_db } from "./src/db.js";
import init from "./src/init.js";
import { mediaRoutes } from "./src/media.js";
import syncAppointmentsRoute from "./src/syncAppointments.js";

import "./types/session";

const pgSession = pkg(session);

const app = express() as express.Application;

// Initialisation
await init();

app.set("port", 8081);

// define middleware body parser
app.use(express.json({ limit: "2mb" }));

// define cors header
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE"],
  })
);

app.use(
  session({
    store: new pgSession({
      pool: app_db, // Verwendet den bestehenden Pool
      tableName: "sessions", // Optional: Tabellenname (Standard: 'session')
    }),
    secret: "your-default-secret", // Wird nicht verwendet, da jede Session ihr eigenes Secret hat
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 }, // 1 Tage
  })
);

// Middleware zum Schutz geschützter Routen
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

app.get("/ping", (_req: Request, res: Response) => {
  res.send({ message: "pong" });
});

app.post("/login", login);

app.post("/register", authMiddleware, register);
// Logout
app.post("/logout", authMiddleware, logout);

app.post("/reset-password", resetPassword);

app.get("/checkAuth", authMiddleware, (req: Request, res: Response) => {
  res.json({ authenticated: true, userId: req.session.userId });
});

app.post("/createInstance", syncAppointmentsRoute);

app.get("/user", authMiddleware, async (req: Request, res: Response) => {
  try {
    const result = await app_db.query("SELECT * FROM users WHERE id = $1", [req.session.userId]);

    let user = result.rows[0];
    delete user.password;

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

courseRoutes(app);

mediaRoutes(app);

app.listen(app.get("port"), () => {
  console.log(`Server running on port http://localhost:${app.get("port")}`);
});
