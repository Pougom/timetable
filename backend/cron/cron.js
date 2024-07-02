import cron from "node-cron";
import init from "../src/init.js"; // Importieren Sie die init-Funktion
// Funktion zum Ausführen des init-Jobs
async function runInitJob() {
    console.log("Cron-Job ausgeführt am:", new Date().toLocaleString());
    try {
        await init();
    }
    catch (err) {
        console.error("Fehler beim Ausführen des Init-Jobs:", err);
    }
}
// Planen Sie den Cron-Job so, dass er jede Minute ausgeführt wird
cron.schedule("* * * * *", () => {
    runInitJob();
});
console.log("Cron-Job ist eingerichtet");
//# sourceMappingURL=cron.js.map