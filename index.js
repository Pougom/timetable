import express from "express";
import cors from "cors";
import pg from 'pg';


const { Pool } = pg;

// PostgreSQL Pool-Konfiguration
const pool = new Pool({
  user: process.env.DB_APP_USER,
  host: process.env.DB_APP_HOST,
  database: process.env.DB_APP_NAME,
  password: process.env.DB_APP_PASS,
  port: process.env.DB_APP_PORT,
});

const app = express();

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

app.get("/ping", (req, res) => {
  res.send({ message: "pong" });
});

// Route für die Abfrage der Daten
app.get("/course/today", async (req, res) => {
  try {
    //const currentDate = new Date().toISOString().slice(0, 10); // Datum im YYYY-MM-DD Format
    //console.log(currentDate);
    const query =
      "select * \
        from timetable t \
        where t.date = current_date ";
    //const data = await pool.query(query, [currentDate]);
    const data = await pool.query(query);

    res.json(data.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.listen(app.get("port"), () => {
  console.log(`Server running on port http://localhost:${app.get("port")}`);
});
