import cron from "node-cron";
import { checkDatabaseConnection, checkSmtpConnection } from "./checkConnections.js";

function logMessage() {
  console.log("Cron-Job ausgeführt am:", new Date().toLocaleString());
  checkDatabaseConnection();
  checkSmtpConnection();
}

// Planen Sie den Cron-Job so, dass er jede Minute ausgeführt wird
cron.schedule("* * * * *", () => {
  logMessage();
});

console.log("Cron-Job ist eingerichtet");
