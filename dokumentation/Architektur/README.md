# Dokumentation zur Software zur Anzeige der Kurse und Prüfungen einer Hochschule

- [Dokumentation zur Software zur Anzeige der Kurse und Prüfungen einer Hochschule](#dokumentation-zur-software-zur-anzeige-der-kurse-und-prüfungen-einer-hochschule)
  - [Beschreibung](#beschreibung)
  - [Entwicklungsumgebung](#entwicklungsumgebung)
  - [Einleitung](#einleitung)
  - [Systemübersicht](#systemübersicht)
    - [Architekturdiagramm](#architekturdiagramm)
      - [Betriebssystem: Photon](#betriebssystem-photon)
    - [Reverse-Proxy Server Caddy](#reverse-proxy-server-caddy)
      - [Applikationsserver NodeJS](#applikationsserver-nodejs)
      - [Interne Datenbank: AppDB](#interne-datenbank-appdb)
    - [Externe Datenbank: StarPlanDB](#externe-datenbank-starplandb)
  - [Backend-Komponenten](#backend-komponenten)
    - [Technologien und Frameworks](#technologien-und-frameworks)
    - [Datenbank-Integration](#datenbank-integration)
    - [API-Endpunkte](#api-endpunkte)
  - [Frontend-Komponenten](#frontend-komponenten)
    - [Benutzeroberfläche](#benutzeroberfläche)
    - [Anzeige auf dem übergroßen Bildschirm](#anzeige-auf-dem-übergroßen-bildschirm)
    - [Verwendung von MUI](#verwendung-von-mui)
  - [Setup und Installation](#setup-und-installation)
    - [Voraussetzungen](#voraussetzungen)
    - [Backend-Installation](#backend-installation)
    - [Frontend-Installation](#frontend-installation)
    - [Raspberry Pi Konfiguration](#raspberry-pi-konfiguration)
      - [Auto Login](#auto-login)
      - [Kiosk-Mode + Aufrufen Webseite](#kiosk-mode--aufrufen-webseite)
      - [Ports](#ports)
  - [Settings](#settings)
    - [Allgemeine Einstellungen](#allgemeine-einstellungen)
    - [User Settings](#user-settings)
  - [Werbemedien-Integration](#werbemedien-integration)
    - [Anzeigen Hochladen und Bearbeiten](#anzeigen-hochladen-und-bearbeiten)
      - [Globale Standardwerte](#globale-standardwerte)
      - [Medien Hochladen / bearbeiten](#medien-hochladen--bearbeiten)
  - [Deployment und Betrieb](#deployment-und-betrieb)
  - [Wartung und Support](#wartung-und-support)
  - [Anhang](#anhang)
    - [Datenbankschema](#datenbankschema)
    - [API-Dokumentation](#api-dokumentation)
    - [Technische Details](#technische-details)

## Beschreibung

Wir arbeiten mit einer mit **Docker** containerisierten Infrastruktur.
Dabei ruft der Client/Raspberry Pi das Frontend über den **NGINX** Service auf.
Als Frontend haben wir uns für **React** entschieden, da es ein sehr umfangreiches und dennoch einfach zu erlernendes Framework ist.
React wird im Produktivsystem als statische Seite von NGINX gehostet.
Zusätzlich wird auf dem Nginx Server eine `/api` Route definiert, die dann einen Proxy zum Backend macht.
Das Backend ist ein **ExpressJS** Server, der in **NodeJS** läuft.
Dieses verwaltet dann z.B. Logins oder Abfragen des Frontends in Form von normalen HTML-Abfragen.
Da die SPLAN Datenbank eine **PostgreSQL** Datenbank ist, verwenden wir auch eine **PostgreSQL** Datenbank für unsere Daten.

![Architektur Diagramm](./Architektur.drawio.svg)

## Entwicklungsumgebung

Unsere Entwicklungsumgebung basiert auf Gitlab und Docker.
Wir arbeiten im Polyrepro-Stil.
Da sich alle Gruppenmitglieder in sehr unterschiedlichen Entwicklungsstadien befinden, haben wir uns für vscode als IDE entschieden.
Dort profitieren wir von dem Feature [Dev Container](https://code.visualstudio.com/docs/devcontainers/containers), das es uns ermöglicht für jeden eine Entwicklungsumgebung zu schaffen, die dem Produktivsystem sehr ähnlich ist.

## Einleitung

Diese Dokumentation beschreibt die Softwarelösung zur Anzeige von Kursen und Prüfungen einer Hochschule auf einem übergroßen Bildschirm. Diese Lösung umfasst ein Backend zur Verwaltung der Daten, eine Anzeige auf einem großen Display und die Möglichkeit, Werbemedien zu integrieren. Ziel ist es, den Studierenden und Mitarbeitern einen schnellen Überblick über aktuelle Informationen zu bieten.

## Systemübersicht

Die Software besteht aus mehreren Komponenten, die zusammenarbeiten, um eine reibungslose Anzeige und Verwaltung der Inhalte zu gewährleisten.

### Architekturdiagramm

**Abbildung 1: Architekturdiagramm**
![Architektur](/uploads/6454c23bd406840b86755c14b49f4e42/Architektur.png)

#### Betriebssystem: Photon

Photon ist ein minimalistisches Container-Host-Linux (von VMware) und bietet ein sicherheitsgehärtetes Gesamtsystem. Es betreibt das Hosting der containerisierten Anwendungen in der virtualisierten Umgebung.

### Reverse-Proxy Server Caddy

Caddy ist ein Reverse-Proxy-Server, der HTTPS Zertifikate automatisch verwaltet.

- Reverse Proxy zum Frontend
- Automatische Zertifikats-Verwaltung (Let’s Encrypt)

#### Applikationsserver NodeJS

- **Node.js:** Serverseitige JavaScript-Laufzeitumgebung
- **Express:** Minimalistisches Web-Framework für Node.js

NodeJS dient als Applikationsserver für das Backend und liefert auch die Frontend-Pages aus.

#### Interne Datenbank: AppDB

Läuft auf PostgreSQL und ist ein objektrelationales DBMS. Sie wird genutzt für das Persistieren der Anwendungsdaten, hält eine Kopie der SPLAN-DB und speichert Bilder, Videos, Einstellungen, Benutzer und Standorte.

### Externe Datenbank: StarPlanDB

Eine PostgreSQL-Datenbank.

## Backend-Komponenten

Das Backend ist das Herzstück der Software und umfasst die Verwaltung der Kurs- und Prüfungsinformationen sowie die Integration mit der PostgreSQL-Datenbank.

### Technologien und Frameworks

- **Programmiersprache:** TypeScript
- **Frameworks:** Node.js, Express.js
- **Datenbank:** PostgreSQL
- **Containerisierung:** Docker

### Datenbank-Integration

Das Backend liest Daten von einer externen PostgreSQL-Datenbank und speichert diese in einer eigenen PostgreSQL-Datenbank zur Anzeige.

### API-Endpunkte

Eine detaillierte Beschreibung der API-Endpunkte, einschließlich Methoden, Pfaden und Beispielen, wird bereitgestellt.

## Frontend-Komponenten

Das Frontend besteht aus der Benutzeroberfläche für die Anzeige und Verwaltung der Kurs- und Prüfungsinformationen.

### Benutzeroberfläche

Die Benutzeroberfläche ist responsiv und passt sich verschiedenen Bildschirmgrößen an. Sie wurde mit React und MUI entwickelt.

### Anzeige auf dem übergroßen Bildschirm

Die Anzeige erfolgt über einen Raspberry Pi, der mit dem übergroßen Display verbunden ist und die Daten in Echtzeit darstellt.

### Verwendung von MUI

Die Material-UI (MUI) Bibliothek wird verwendet, um eine ansprechende und konsistente Benutzeroberfläche zu gewährleisten.

## Setup und Installation

Eine Schritt-für-Schritt-Anleitung zur Installation und Konfiguration der Software.

### Voraussetzungen

- **Hardware:** PC für das Backend, Raspberry Pi für die Anzeige
- **Software:** Node.js, PostgreSQL, Docker

### Backend-Installation

Anweisungen zur Installation und Konfiguration des Backend-Servers. Da Docker verwendet wird, wird auch die Erstellung und Nutzung von Docker-Containern beschrieben.

1. Installieren Sie Docker.
2. Erstellen Sie ein Dockerfile für das Backend.
3. Bauen Sie das Docker-Image: `docker build -t backend-image .`
4. Starten Sie den Container: `docker run -d -p 3000:3000 --name backend-container backend-image`

### Frontend-Installation

Anweisungen zur Installation und Konfiguration des Frontends. Auch hier wird Docker verwendet.

1. Erstellen Sie ein Dockerfile für das Frontend.
2. Bauen Sie das Docker-Image: `docker build -t frontend-image .`
3. Starten Sie den Container: `docker run -d -p 3001:3001 --name frontend-container frontend-image`

### Raspberry Pi Konfiguration

Anweisungen zur Einrichtung und Konfiguration des Raspberry Pi für die Anzeige.

- **Hostname:** foyer-anzeige
- **User:** pi
- **Password:** Test1234!

#### Auto Login

Über die Konsole erreicht man mit `sudo raspi-config` die Konfigurations-GUI. Unter "System Options > Boot / Auto Login" kann die Option "Desktop Autologin: Desktop GUI" gewählt werden. Dadurch bootet der Pi automatisch unter dem Standard-User auf den Desktop des Betriebssystems.

#### Kiosk-Mode + Aufrufen Webseite

Zum automatischen Wechseln von der Standardansicht in den Kioskmodus nutzen wir Wayfire. Dazu muss man lediglich die `wayfire.ini` anpassen. Um auf sie zuzugreifen, gibt man `sudo nano .config/wayfire.ini` in die Konsole ein. Am unteren Ende kann man nun Code für den Autostart und die gewünschte Webseite hinzufügen:

ini
[autostart]
panel = wfrespawn wf-panel-pi
background = wfrespawn pcmanfm --desktop --profile LXDE-pi
xdg-autostart = lxsession-xdg-autostart
chromium = chromium-browser https://anzeige2.swt.w-hs.de/ --kiosk --noerrdialogs --disable-infobars --no-first-run --ozone-platform=wayland --enable-features=OverlayScrollbar --start-maximized
screensaver = false
dpms = false

#### Ports

Die Ports und Anschlüsse des Raspberry sind weiterhin offen. Auch wenn das Tutorial empfiehlt, diese zu schließen, wurde sich dafür entschieden, mögliches Debuggen via Funk-Tastatur zu betreiben, da auf dem Pi keine sensiblen Daten gespeichert werden.

## Settings

Nachdem man sich als User oder Admin angemeldet hat, kommt man auf die Settings-Seite. Dort kann man zwischen den Seiten: Allgemeine Einstellungen, User Einstellungen und Media Settings wählen. Die Media Settings werden im Abschnitt Media-Settings erläutert.

### Allgemeine Einstellungen

Unter den allgemeinen Einstellungen kann man den Standort einstellen, den man haben möchte. Hier kann man zwischen Bocholt, Gelsenkirchen und Recklinghausen wählen. Des Weiteren kann man hier die Untertitel für den Ticker-Text eingeben, löschen oder ändern. Je nachdem ob man als User oder Admin eingeloggt ist, hat man auf der allgemeinen Einstellungen-Seite eine erweiterte oder verkürzte Ansicht des Service-Status.

### User Settings

In den User Settings kann man einen User anlegen, indem man einen Benutzernamen, eine E-Mail-Adresse und ein Passwort vergibt. Als Admin kann man die Daten auch verändern, zum Beispiel das Passwort oder die E-Mail-Adresse. Des Weiteren kann man User auch löschen.

## Werbemedien-Integration

### Anzeigen Hochladen und Bearbeiten

Um die auf der Webseite angezeigten Medien zu verwalten und bearbeiten, muss man sich zuerst unter [Login](https://

anzeige2.swt.w-hs.de/login) einloggen. Nach dem Login landet man auf der Settings-Seite. Am linken Rand kann man nun via dem Bild-Symbol zur Media-Seite wechseln: [Media-Page](https://anzeige2.swt.w-hs.de/settings/media)
![SeetingsToMedia](/uploads/cfa3c0b92c68eef99398811851df03a5/SeetingsToMedia.png)
**Abbildung 2: Link zur Media-Page in rot**

#### Globale Standardwerte

- **Vollbild-Intervall:** Wenn es keine weiteren Termine mehr gibt, wird anstatt des Timetables eine Vollbild-Werbung angezeigt. Hier kann man die Länge in Sekunden angeben, die diese angezeigt werden soll.
- **Globale Medien-Anzeigedauer:** Werbung am rechten und unteren Rand wechselt durch die hinterlegten Bilder in diesem Intervall, wenn nicht anders eingestellt.

#### Medien Hochladen / bearbeiten

Hier kann man ein Medium auswählen und dann den Namen bearbeiten, das Bild löschen, wählen ob es die globale Anzeigedauer oder eine andere nutzen soll, wählen ob es als rechte, untere oder Vollbildwerbung angezeigt wird und sich eine Vorschau ansehen.

## Deployment und Betrieb

Best Practices für das Deployment und den Betrieb der Softwarelösung. Hier wird auch die Nutzung von Docker-Desktop für die Verwaltung der Container beschrieben.

## Wartung und Support

Informationen zur Wartung der Software und wie man Support erhält.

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

### API-Dokumentation

Vollständige API-Dokumentation mit Beispielen.

### Technische Details

Zusätzliche technische Informationen und Spezifikationen.
