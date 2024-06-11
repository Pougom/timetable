import pkg from "connect-pg-simple";
import cors from "cors";
import express from "express";
import session from "express-session";

import { login, logout, register, resetPassword } from "./src/auth.js";
import { courseRoutes } from "./src/course.js";
import { app_db } from "./src/db.js";
import init from "./src/init.js";
import { mediaRoutes } from "./src/media.js";
import syncAppointmentsRoute from "./src/syncAppointments.js";

import nodemailerTransporter from "./src/mail.js";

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

// Middleware zum Schutz geschützter Routen
export function authMiddleware(req, res, next) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

app.get("/ping", (req, res) => {
  res.send({ message: "pong" });
});

app.post("/login", login);

app.post("/register", authMiddleware, register);
// Logout
app.post("/logout", authMiddleware, logout);

app.post("/reset-password", resetPassword);

app.get("/checkAuth", authMiddleware, (req, res) => {
  res.json({ authenticated: true, userId: req.session.userId });
});

app.post("/createInstance", syncAppointmentsRoute);

app.get("/user", authMiddleware, async (req, res) => {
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

// app.get('/mailserverping', (req, res) => {
//   const target = process.env.SMTP_HOST; // Ersetze durch deinen Mailserver
//   const port = process.env.SMTP_PORT; // SMTP-Port
//   const startTime = new Date().valueOf();

//   const client = new net.Socket();

//   client.connect(port, target, () => {
//     const endTime = new Date().valueOf();
//     const latency = endTime - startTime;
//     client.destroy();
//     res.send({ latency });
//   });

//   client.on('error', (error) => {
//     res.send({ latency: -1 });
//   });

//   client.setTimeout(500, () => { // Timeout nach 5 Sekunden
//     client.destroy();
//     res.send({ latency: -99999 });
//   });
// });

app.get('/mailserverping', async (req, res) => {
  const startTime = Date.now();
  let available = null;
  try {
    nodemailerTransporter.verify(function (error, success) {
      if (error) {
        available = false;
      } else {
        available = true;
      }
    });
    while (available === null) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    console.log(nodemailerTransporter)
    const endTime = Date.now();
    const latency = endTime - startTime;
    res.json({ available, latency });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


