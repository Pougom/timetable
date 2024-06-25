import pkg from "connect-pg-simple";
import cors from "cors";
import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import session, { Store } from "express-session";
import { authMiddleware, login, logout, resetPassword } from "./auth.js";
import courseRoutes from "./routes/course.js";
import mediaRoutes from "./routes/media.js";
import userRoutes from "./routes/user.js";
import usersRoutes from "./routes/users.js";
import { app_db, checkAppDBConnection, checkSplanDBConnection } from "./services/db.js";
import { checkMailConnection } from "./services/mailer.js";
import syncAppointmentsRoute from "./syncAppointments.js";
import AuthenticatedRequest from "./types/AuthenticatedRequest.js";

const pgSession = pkg(session);

const app = express() as express.Application;

app.set("port", 8081);

// define middleware body parser
app.use(express.json({ limit: "2mb" }));

// define cors header
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE", "PATCH"],
  })
);

// Definiere das Ratenlimit: 1 Anfrage alle 10 Sekunden (10000 ms)
// const limiter = rateLimit({
//   windowMs: 10 * 1000, // 10 Sekunden
//   max: 1, // maximale Anzahl an Anfragen pro Fenster
//   message: "Too many requests, please try again later.",
// });

app.use(
  session({
    store: new (pgSession as unknown as { new (options: any): Store })({
      pool: app_db, // Verwendet den bestehenden Pool
      tableName: "sessions", // Optional: Tabellenname (Standard: 'session')
    }),
    secret: "your-default-secret", // Wird nicht verwendet, da jede Session ihr eigenes Secret hat
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 }, // 1 Tage
  })
);

const limiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
export { limiter };

app.get("/api/ping", (_req: Request, res: Response) => {
  res.send({ available: true, latency: 1, port: app.get("port") });
});

app.post("/api/login", login);

// Logout
app.post("/api/logout", authMiddleware, limiter, logout);

app.post("/api/reset-password", (req: Request, res: Response) => {
  const { email } = req.body;

  try {
    resetPassword(email);

    res.status(200).send({ message: "Password reset email sent" });
  } catch (error: Error | any) {
    console.error("Error resetting password:", error);
    res.status(500).send({ message: "Error resetting password: " + error?.message || error });
  }
});

app.get("/api/checkAuth", authMiddleware, limiter, (req: AuthenticatedRequest, res: Response) => {
  res.json({ authenticated: true, userId: Number(req.session.userId) });
});

app.post("/api/createInstance", syncAppointmentsRoute);

// Routes with Router
app.use("/api/user", userRoutes);
app.use("/api/users", usersRoutes);

app.use("/api/course", courseRoutes);

app.use("/api/media", mediaRoutes);

app.get("/api/mailserver", authMiddleware, limiter, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkMailConnection(_req);
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});

app.get("/api/database/app", authMiddleware, limiter, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkAppDBConnection(_req);
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});
app.get("/api/database/splan", authMiddleware, limiter, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkSplanDBConnection(_req);
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});
export default app;
