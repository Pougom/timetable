# Standardisierte Bannerformate
Damit wir allgemein gültige Formate in der Darstellung verwenden wollen, haben wir uns informiert, welches Bannerformat für die horizontale und vertikale Darstellungsweise verwendet werden soll. Dazu haben diese [Informationen](https://www.hanseranking.de/bannerformate-welche-gibt-es/) gefunden.
Kernkonzept sind folgende Bilder:
![für Computer](<Anzeige_Computer.png>)
![für Mobil](<Anzeige_Mobil.png>)  

Wir haben uns für die Bildschirmformate bei Computer von 300x600px und bei Mobilgeräten von 300x100 entschieden.
Bedeutet ein 1:2 Format für die breite Darstellungsart (Computer) und 3:1 für Tablet und Mobil.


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
