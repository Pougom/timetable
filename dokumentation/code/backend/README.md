# Backend

Zu `backend`

- In `db` werden die Tabellen der APP_DB festgelegt und befüllt. Termine, Standorte, Medien, aber auch Einstellungen und Benutzer werden dort gespeichert.
- Die `test` ist nun überflüssig und wurde zuvor verwendet, um den Code des Frontends zu testen.

`backend/__tests__`

- Backend Testing mit Jest
- Die Tests lassen sich mit `npm test` in der Konsole ausführen

`backend/cron`

- HealthTests der APP_DB, SPLAN_DB und des Mailservers werden alle 10 Minuten ausgeführt
- Die SPLAN_DB wird stündlich aktualisiert

`backend/routes`

- `/api` ist die Hauptroute, die auf alle anderen Routen verweist, die logisch getrennt fungieren
- `/auth` prüft die Korrektheit des users
- `/course` zieht sich die tagesaktuellen Kurse (aus APP_DB)
- `/location` zieht sich die Standorte (aus APP_DB)
- `/media` CRUD von Medien
- `/settings` CRUD von Medieneinstellungen
- `/status` zum Statusmonitoring auf der Hauptseite nach dem Login
- `/users` CRUD von User

`services`
`services/db`

- Enthält pool Daten der Datenbankverbindung, die im gesamten Backend verwendet werden
- Prüft, ob Daten in Datenbank enthalten sind
- Prüft Datenbankverbindung, welche in der Route `/status` und `cron` verwendet werden

`service/mailer`

- erzeugt eine Verbindung zum Mailserver, um Passwort zurücksetzten zu können und den Status abzufragen

`service/ user`

- gibt den Nutzer zurück und kann prüfen, ob es sich bei dem Nutzer, um einen Admin handelt
- die `isAdmin` Funktion wird genutzt, damit nur der Admin Nutzer verwalten kann und er ein besseres Monitoring der Statusseite bekommt.

`types`

- Zur Typendeklaration unterteilt wie api Routen

`utils/validation`

- zur Validierung von Email, Nutzernamen und Passwort.

`app`

- Zentrale App mit express.js und die Konfigurations-Einstellung wie Port auf dem gehört wird, Routen, Limit für JSON uplaod, die zugelassen HTTP Verben usw. für experss.js.

`auth`

- Implementiert Authentifizierungsfunktionen, einschließlich Middleware zur Überprüfung der Benutzersitzung, Funktionen für Login und Logout sowie das Zurücksetzen von Passwörtern.

`init`

- Definiert asynchrone Initialisierungsfunktion, die Verbindungen zu app_db und splan_db herstellt, Tabellen und Standarddaten initialisiert, und Daten wie Termine und Standorte synchronisiert, wobei Fehler bei jeder Operation behandelt und geloggt werden.

`server`

- Erledigt setup Aufgaben und startet Express Server.

`sync`

- Der Code definiert Funktionen zur Synchronisation von Terminen und Standorten zwischen app_db und splan_db.
