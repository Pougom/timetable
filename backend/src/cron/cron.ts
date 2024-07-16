import express from "express";
import cron from "node-cron";
import { queryNewStatus } from "../routes/status.js";
import { app_db, checkDBConnection, splan_db } from "../services/db.js";
import { checkMailConnection } from "../services/mailer.js";
import { syncAppointments, syncLocations } from "../sync.js";

const router = express.Router();

// Funktion zum Ausführen des init-Jobs
async function runHealthTestJob() {
  try {
    queryNewStatus("app_db", checkDBConnection(app_db));
    queryNewStatus("splan_db", checkDBConnection(splan_db));
    queryNewStatus("mail", checkMailConnection());
  } catch (err) {
    console.error("Fehler beim Ausführen des HealthTest-Jobs:", err);
  }
}

async function runSyncSplan() {
  try {
    await syncLocations();
    await syncAppointments();
  } catch (err) {
    if (err instanceof Error) {
      console.error("Fehler beim Synchronisieren der Daten:", err.message);
    } else {
      console.error("Fehler beim Synchronisieren der Daten:", err);
    }
  }
}

// Planen Sie den Cron-Job so, dass er jede Minute ausgeführt wird
/*
# ┌────────────── second (optional)
# │ ┌──────────── minute
# │ │ ┌────────── hour
# │ │ │ ┌──────── day of month
# │ │ │ │ ┌────── month
# │ │ │ │ │ ┌──── day of week
# │ │ │ │ │ │
# │ │ │ │ │ │
# * * * * * *
*/
cron.schedule("*/10 * * * *", () => {
  runHealthTestJob();
});

cron.schedule("0 * * * *", () => {
  runSyncSplan();
});

console.log("Cron-Job ist eingerichtet");

export default router;
