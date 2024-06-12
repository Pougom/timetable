import { app_db, executeSqlFile, splan_db, tableHasData } from "./services/db.js";
import { syncAppointments } from "./syncAppointments.js";

export default async function init() {
  // Initialisierung
  app_db.on("error", (err) => {
    console.error("App DB connection error: ", err);
  });
  app_db.once("connect", () => {
    console.log("App_DB: connected");
  });
  try {
    await app_db.connect();
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Fehler beim Verbinden mit der App Datenbank: ", err.message);
    }
    console.error("Fehler beim Verbinden mit der App Datenbank: ", String(err));

    // Beende das Programm
    process.exit(1);
  }

  splan_db.on("error", (err) => {
    console.error("SPLAN_DB: connection error: ", err);
  });
  splan_db.once("connect", () => {
    console.log("SPLAN_DB: connected");
  });
  try {
    await splan_db.connect();
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("SPLAN_DB: Fehler beim Verbinden: ", err.message);
    }
    console.error("SPLAN_DB: Fehler beim Verbinden: ", err);
  }

  try {
    await initTables();
    await initDefaults();

    await syncAppointments();
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Fehler beim initialisieren der Datenbanken: ", err.message);
    }
    console.error("Fehler beim initialisieren der Datenbanken: ", err);
  }
}

async function initTables() {
  try {
    await executeSqlFile(app_db, "db/app_db-tables.init.sql");
    console.log("APP_DB: Tables initialized if not exists.");
  } catch (err: unknown) {
    console.error("APP_DB: Error initializing tables:", err);
  }
}

async function initDefaults() {
  try {
    const tablesToCheck = ["courses", "appointments", "users"];
    let tablesHaveData = false;

    for (const table of tablesToCheck) {
      if (await tableHasData(table)) {
        tablesHaveData = true;
        break;
      }
    }

    if (!tablesHaveData) {
      await executeSqlFile(app_db, "db/app_db-data.init.sql");
      console.log("APP_DB: Default Data initialized.");
    } else {
      console.log("APP_DB: Skipping defaults initialization.");
    }
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error("APP_DB: Error initializing Defaults: " + err.message);
    }
    throw new Error("APP_DB: Error initializing Defaults: " + err);
  }
}
