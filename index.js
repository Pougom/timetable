import express from "express";
import session from "express-session";
import pkg from "connect-pg-simple";
import cors from "cors";

import { app_db, initDB } from "./src/db.js";
import { login, register, logout, resetPassword } from "./src/auth.js";
import syncAppointmentsRoute, { syncAppointments } from "./src/syncAppointments.js";

const pgSession = pkg(session);

const app = express();

// Initialisierung
await initDB();
try {
  await syncAppointments();
  console.log("Termine erfolgreich geladen.");
} catch(err){
  console.error("Fehler beim Laden der Termine", err);
}

app.set("port", 8081);

// define middleware body parser
app.use(express.json({ limit: "2mb" }));

// define cors header
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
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
function authMiddleware(req, res, next) {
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

// Route für die Abfrage der Daten
app.get("/course/today", async (req, res) => {
  try {
    //const currentDate = new Date().toISOString().slice(0, 10); // Datum im YYYY-MM-DD Format
    //console.log(currentDate);
    const query = `
    SELECT start_time,
       start_date,
       end_time,
       end_date,
       c.name          AS event_name,
       c.lecturer,
       c.teaching_semester,
       c.room,
       c.extended_info AS comment
FROM appointments a
         JOIN courses c ON a.course_id = c.id
WHERE a.start_date = current_date
ORDER BY start_time, c.name;
        `;
    //const data = await app_db.query(query, [currentDate]);
    const data = await app_db.query(query);

    res.json(data.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.post("/createInstance", syncAppointmentsRoute);

app.get("/user", authMiddleware, async (req, res) => {
  try {
    const result = await app_db.query("SELECT * FROM users WHERE id = $1", [
      req.session.userId,
    ]);

    let user = result.rows[0];
    delete user.password;

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(app.get("port"), () => {
  console.log(`Server running on port http://localhost:${app.get("port")}`);
});
