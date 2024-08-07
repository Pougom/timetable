## Inhaltsverzeichnis

1. [Zu `.devcontainer`](#zu-devcontainer)

   - [env.local.example](#envlocalexample)
   - [app.env](#appenv)
   - [devcontainer.json](#devcontainerjson)
   - [docker-compose.yml](#docker-composeyml)
   - [SPLAN_DB](#splan_db)

2. [Zu `.vscode`](#zu-vscode)

   - [Extensions](#extensions)
   - [Port 9229](#port-9229)
   - [Debug Infos](#debug-infos)

3. [Zu `backend`](#zu-backend)

   - [db](#db)
   - [test](#test)
   - [backend/**tests**](#backend__tests__)
   - [backend/cron](#backendcron)
   - [backend/routes](#backendroutes)

4. [Zu `services`](#zu-services)

   - [services/db](#servicesdb)
   - [service/mailer](#servicemailer)
   - [service/user](#serviceuser)

5. [Zu `types`](#zu-types)

6. [Zu `utils/validation`](#zuutilsvalidation)

7. [Zu `app`](#zu-app)

8. [Zu `auth`](#zu-auth)

9. [Zu `init`](#zu-init)

10. [Zu `server`](#zu-server)

11. [Zu `sync`](#zu-sync)

12. [Zu `frontend`](#zu-frontend)

    - [frontend/cypress](#frontendcypress)
    - [frontend/public](#frontendpublic)
    - [frontend/src/components](#frontendsrccomponents)
      - [button/LogoutButton](#buttonlogoutbutton)
      - [form/SettingsKeyForm](#formsettingskeyform)
      - [input/PasswordInput](#inputpasswordinput)
      - [input/UploadFile](#inputuploadfile)
      - [media/MediaLoader](#mediamedialoader)
      - [media/MediaPreview](#mediamediapreview)
      - [text/Snackbar](#textsnackbar)
      - [text/TimeIndicator](#texttimeindicator)
      - [timetable/TimeTable](#timetabletimetable)
    - [frontend/src/config/displayOptions](#frontendsrcconfigdisplayoptions)
    - [frontend/src/context](#frontendsrccontext)
      - [AuthProvider](#authprovider)
      - [DarkModeProvider](#darkmodeprovider)
      - [MediaProvider](#mediaprovider)
      - [MessageProvider](#messageprovider)
      - [ProtectedRoute](#protectedroute)
      - [SettingsProvider](#settingsprovider)
    - [frontend/src/pages/settings](#frontendsrcpagessettings)
      - [Allgemein](#allgemein)
      - [Media](#media)
      - [Users](#users)
    - [frontend/src/services](#frontendsrcservices)
    - [frontend/src/types](#frontendsrctypes)
    - [utils](#utils)
    - [App.tsx](#apptsx)
    - [index.css](#indexcss)
    - [main.tsx](#maintsx)

13. [Anhang](#anhang)
    - [Datenbankschema](#datenbankschema)

---

Zu `.devcontainer`

- Die Datei `env.local.example` muss kopiert, eingefügt und in `env.local` umbenannt werden. Dazu muss der korrekte `SMTP_USER` und das zugehörige Passwort angegeben werden. Die `.gitignore`-Datei wird aus Sicherheitsgründen nicht in das Repository gepusht.
- Die `app.env` enthält alle Daten zur internen `APP_DB` und der im Dockercontainer liegenden `SPLAN_DB`, sowie dem `SMTP Server`.
- Die `devcontainer.json` enthält die zu übergebenden Werte, die bei einem Build / Rebuild an Docker übergeben werden.
- Die `docker-compose.yml` dient als Basisdatei für die Generierung der Container.
- Die `SPLAN_DB` wird im Init erzeugt, um mit den Beispieldaten arbeiten zu können.

Zu `.vscode`

- Es wurden Extensions global eingebunden.
- Port 9229 für Node
- Debug Infos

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

Zu `frontend`

`frontend/cypress`

- End to End tests mit cypress können mit **Befehl einfügen zzgl. Dateipfad bei dem das ausgeführt werden muss** ???

`frontend/public`

- favicon für Logo des Tabs
- Whs Logo für Dark und White Mode

`frontend/src/components/button/LogoutButton`

- Button für Logout

`frontend/src/components/form/SettingsKeyForm`

- Komponente mit Textfeld und Button, welche genutzt wird, um im Medientab das Vollbildintervall und die Globale Medien Anzeigedauer festzulegen.

`frontend/src/components/input/PasswordInput`

- Komponente, die im Login Screen verwendet wird und als Passwortfeld genutzt wird, welche das Passwort auch anzeigen kann

`frontend/src/components/input/UploadFile`

- Komponente, die im Mediatab angezeigt wird, falls kein Element bei dem Dropdown der Medienauswahl ausgewählt wurde. Es handelt sich um den Uploadbutton, der eben deaktiviert ist, sobald ein Medium ausgewählt wurde.

`frontend/src/components/media/MediaLoader`

- Sind keine Kurse vorhanden, sorgt der Medialoader dafür, dass durchgehend Vollbildwerbung, statt des Stundenplans angezeigt wird.
- Generell wird es auch dazu verwendet, um im gesamten Bildschirm responsive Werbung rechts an der Seite für Breitbildmonitore und unten für schmalere Monitore / Handys anzuzeigen.
- Format rechts: 1:2
- Format unten: 6:1 / 3:1

`frontend/src/components/media/MediaPreview`

- Sobald man bei dem Mediatab ein Element aus dem Dropdown auswählt, gibt es unter den Einstellungsmöglichkeiten eine Preview des ausgewählten Elements.

`frontend/src/components/text/Snackbar`

- "Snackbar" bezeichnet ein UI-Element, das eine kurze und informative Nachricht anzeigt. Es wird verwendet, um Benutzern Feedback zu geben, z. B. wenn eine Aktion erfolgreich abgeschlossen wurde, eine Warnung angezeigt werden muss oder um eine kurze Bestätigung zu liefern.

`frontend/src/components/text/TimeIndicator`

- Das aktuelle Datum und die aktuelle Zeit, welche in der Hauptansicht verwendet wird.

`frontend/src/components/timetable/TimeTable`

- Die Tabelle des Stundenplans wird hier erzeugt.
- Falls keine Termine an dem Tag vorhanden sind, wird die Vollbildanzeige dauerhaft gespielt

`frontend/src/config/displayOptions`

- Konfiguration der Werbung mit Pixel und Name

**Bitte Provider prüfen** ???
`frontend/src/context/AuthProvider`

- Verwaltet den Authentifizierungsstatus und Nutzerdaten, und zeigt eine Lade-Seite an, bis der Authentifizierungsstatus bestimmt ist.

`frontend/src/context/DarkModeProvider`

- Unterstützung von DarkMode

`frontend/src/context/MediaProvider`

- Verwaltung und Aktualisierung einer Medienliste, ermöglicht das Laden spezifischer Mediendateien und nutzt Reducer und Effekte zur Zustandsverwaltung.

`frontend/src/context/MessageProvider`

- Bietet eine funktion an um eine Message anzueigen zu lassen

`frontend/src/context/ProtectedRoute`

- Der Code definiert eine Komponente ProtectedRoute in React, die überprüft, ob ein Benutzer authentifiziert ist und, falls nicht, ihn zur Anmeldeseite umleitet.

`frontend/src/context/SettingsProvider`

- Erstellt Kontext-API, um Anwendungseinstellungen zu verwalten, zu aktualisieren und bei Bedarf neu zu laden, wobei während des Ladeprozesses eine Ladeanzeige angezeigt wird.

`frontend/src/pages/settings/Allgemein`

- Status Monitoring von Backend, SPLAN_DB, APP_DB und Mailserver
- `Allgemein` bindet `ServiceStatus`, also die jeweiligen Tabellen der Statusanzeige ein, genauso wie die `Location`
- `Location` speichert den Standard Standort, der verwendet werden soll
- `ServiceStatus`, also die Monitoring-Anzeige, wird jede 5 Sekunden aktualisiert und erzeugt die einzelnen Tabellen des Monitorings mit der `StatusTableRow`
- `StatusTableRow` löst die Statusdaten in einer Tabelle auf

`frontend/src/pages/settings/Media`

- `Media` ist die Anzeigeseite, sobald auf den Medientab geklickt wird. Dort werden alle Elemente eingebunden.
- `MediaForm` wird als übergreifendes Element für den Upload neuer Elemente, also der `MediaUploadForm` und editieren von bereits hochgeladenen Elementen, also der `MediaEditForm` verwendet. Es kann festgelegt werden, dass die Anzeigedauer die Globale festgelegte Dauer ist.
  Falls es sich um ein Video handelt, wird die Option hinzugefügt, die Videolänge als Anzeigedauer zu verwenden.
  Man kann, falls nicht die Globale Anzeigedauer verwendet wird, die Anzeigedauer selbst bestimmen und die Darstellungsoption auswählen (Rechts, Unten, Vollbild).
  Sobald ein Element ausgewählt wurde, wird die `MediaPreview` angezeigt, die eine Vorschau auf das Element gibt, welches zum Editieren, bzw. zum Upload ausgewählt wurde.
- `MediaEditForm` macht es möglich, falls ein Medium über Dropdown (`MediaLibrary`) ausgewählt wurde, dieses zu bearbeiten. Dazu erzeugt es die nötigen Elemente direkt auf der Mediatab Seite und zieht sich die Daten aus der Datenbank und aktualisiert sie dort wieder.
- `MediaLibrary` beinhaltet das Dropdown-Element zur Auswahl der hochgeladenen Medien, falls kein Element ausgewählt wurde (Standard), wird die `UploadMediaForm` angezeigt. Falls ein Medium ausgewählt wurde, wird die `MediaEditForm` angezeigt. Der entfernen Button, wird nur aktiviert, falls ein schon hochgeladenes Element ausgewählt wurde.
- `MediaUploadForm` wird aufgerufen, sobald kein Element im Dropdown ausgewählt wurde (Standard). Es beinhaltet den Button, um ein Element auszuwählen. Der Filename wird angezeigt, falls ein Element ausgewählt wurde. Die restlichen Einstellungen sind wie in `MediaForm` beschrieben.

`frontend/src/pages/settings/Users`

- `CreateUserForm` Sie ermöglicht einem Admin das Anlegen von neuen Usern.
- `DeleteUserButton` Als Admin kann man andere User löschen.
- `EditOwnUserForm` Wenn man nur ein User ist, kann man sein eigenes Passwort aktualisieren.
- `EditUserForm` Rechtevergabe zum Admin von Usern, soweit man selbst ein Admin ist.
- `Users` Holt sich die Datensätze von User/Admin und sortiert sie. Dann
  werden die Formulare erzeugt und zurückgegeben. Nutz `frontend/src/services/user`.

`frontend/src/services`

- `auth` Autorisierung über das Backend.
- `media` Holt die Medialiste aus der Datenbank.
- `ServiceStatus` Prüfen des Backend-Status, Mail-Server Status und den Status der beiden Datenbanken SplanDB und AppDB.
- `settings` Beinhaltet die Funktionen für das Update und das Abrufen eines Settings (key). Und Abrufen aller Settings.
- `user` Beinhaltet die Abfrage der User aus dem Backend.

`frontend/src/types`

- Typendeklarationen, die im Frontend verwendet wurden.

`utils`

- `time` sorgt für die korrekte Zeitdarstellung
- `validation` validiert Usernamen, Passwort und Email-Addresse

`App.tsx`

- bindet alle Frontendelemente ein

`index.css`

- allgemeines styling Frontendübergreifend

`main.tsx`

- bindet `App.tsx` ein

Was noch zu sagen ist, dass an einer Möglichkeit gearbeitet wurde, dass der Standort des Frontends und der Tag, der angezeigt werden soll, customizable sind. Siehe Merge Request `19-unterstutzung-mehrerer-standorte-tage-2`.

## Anhang

### Datenbankschema

Detaillierte Beschreibung des Datenbankschemas. Für die Anwendung sind die Relationen `locations`, `courses`, `appointments`, `users`, `sessions`, `media`, `settings` und `service-status` erstellt worden.

- **Tabelle `locations`:**

  - `id`: Eine eindeutige Kennung für jeden Standort (automatisch generiert)
  - `version`: Eine Versionsnummer für den Standort
  - `name`: Der Name des Standorts
  - `parentlocationid`: Ein optionaler Verweis auf einen übergeordneten Standort (selbstreferenzielle Beziehung)
  - `archived`: Ein boolescher Wert, der angibt, ob der Standort archiviert ist

- **Tabelle `courses`:**

  - `id`: Eine eindeutige Kennung für jeden Kurs (automatisch generiert)
  - `shortname`: Ein kurzer Name des Kurses
  - `name`: Der vollständige Name des Kurses
  - `lecturer`: Ein Array von Dozenten
  - `teachingsemester`: Ein Array von Semestern, in denen der Kurs unterrichtet wird
  - `room`: Der Raum, in dem der Kurs stattfindet
  - `locationid`: Ein Verweis auf die `locations`-Tabelle, der den Standort des Kurses angibt
  - `extendedinfo`: Zusätzliche Informationen zum Kurs
  - `appointmentid`, `appointmentversion`, `physicalhappeningid`, `physicalhappeningversion`: Weitere Felder für spezifische Termin- und Ereignis-IDs und -Versionen

- **Tabelle `appointments`:**

  - `id`: Eine eindeutige Kennung für jeden Termin (automatisch generiert)
  - `starttime`: Der Beginn des Termins
  - `endtime`: Das Ende des Termins
  - `courseid`: Ein Verweis auf die `courses`-Tabelle, der den zugehörigen Kurs angibt

- **Tabelle `users`:**

  - `id`: Eine eindeutige Kennung für jeden Benutzer (automatisch generiert)
  - `email`: Die E-Mail-Adresse des Benutzers (eindeutig)
  - `username`: Der Benutzername (eindeutig)
  - `password`: Das Passwort des Benutzers
  - `isAdmin`: Ein boolescher Wert, der angibt, ob der Benutzer ein Administrator ist

- **Tabelle `sessions`:**

  - `sid`: Die Sitzungs-ID
  - `sess`: Die Sitzungsdaten im JSON-Format
  - `expire`: Das Ablaufdatum und die Ablaufzeit der Sitzung

- **Tabelle `media`:**

  - `id`: Eine eindeutige Kennung für jedes Medium (automatisch generiert)
  - `shortname`: Ein kurzer Name des Mediums
  - `name`: Der Name des Mediums (eindeutig)
  - `filename`: Der Dateiname des Mediums
  - `filetype`: Der Dateityp des Mediums
  - `filedata`: Die Datei als Byte-Array
  - `useglobalduration`: Ein boolescher Wert, der angibt, ob eine globale Dauer verwendet wird
  - `duration`: Die Dauer des Mediums
  - `displayoption`: Die Anzeigeoption des Mediums
  - `createdat`: Das Erstellungsdatum des Mediums (standardmäßig auf die aktuelle Zeit gesetzt)

- **Tabelle `settings`:**

  - `key`: Der Schlüssel der Einstellung (eindeutig)
  - `value`: Der Wert der Einstellung
  - `type`: Der Typ der Einstellung (standardmäßig text)
  - `description`: Eine Beschreibung der Einstellung

- **Tabelle `service-status`:**
  - `id`: Eine eindeutige Kennung für jeden Dienststatus (automatisch generiert)
  - `type`: Der Typ des Dienstes
  - `latency`: Die Latenz des Dienstes
  - `isrunning`: Ein boolescher Wert, der angibt, ob der Dienst läuft
  - `error`: Fehlermeldungen, falls vorhanden
  - `lastchecked`: Der Zeitpunkt der letzten Überprüfung
  - `Indexidxservicestatustype`: Ein Index für die Spalte `type`
  - `Indexidxservicestatuslastchecked`: Ein Index für die Spalte `lastchecked`
