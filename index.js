import pkg from "connect-pg-simple";
import cors from "cors";
import express from "express";
import session from "express-session";

import { authRoutes } from "./src/auth.js";
import { courseRoutes } from "./src/course.js";
import { app_db } from "./src/db.js";
import init from "./src/init.js";
import { mediaRoutes } from "./src/media.js";
import syncAppointmentsRoute from "./src/syncAppointments.js";
import { usersRoutes } from "./src/users.js";

const pgSession = pkg(session);

const app = express();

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

app.get("/ping", (req, res) => {
  res.send({ message: "pong" });
});

app.post("/createInstance", syncAppointmentsRoute);

authRoutes(app);

usersRoutes(app);

courseRoutes(app);

mediaRoutes(app);

app.listen(app.get("port"), () => {
  console.log(`Server running on port http://localhost:${app.get("port")}`);
});
