//import express from 'express';
//import { Pool } from 'pg';

const express = require("express");
const { Pool } = require("pg");

// PostgreSQL Pool-Konfiguration
const pool = new Pool({
  user: process.env.DB_APP_USER,
  host: process.env.DB_APP_HOST,
  database: process.env.DB_APP_NAME,
  password: process.env.DB_APP_PASS,
  port: process.env.DB_APP_PORT,
});

const app = express();
const PORT = 8081;

// Route für die Abfrage der Daten
app.get("/course/today", async (req, res) => {
  try {
    //const currentDate = new Date().toISOString().slice(0, 10); // Datum im YYYY-MM-DD Format
    //console.log(currentDate);
    const query =
      "select * from timetable.public.timetable   t  where t.date = current_date ";
    //const data = await pool.query(query, [currentDate]);
    const data = await pool.query(query);

    res.json(data.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});
app.get("/data", async (req, res) => {
  try {
    const result = await pool.query(
      "select * from timetable.public.timetable t "
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Datenbankfehler aufgetreten");
  }
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
