# Programm Architektur

![Architektur Diagramm](./Architektur.drawio.svg)

## Beschreibung:

Wir arbeiten mit einer containerisierten Infrastruktur.
Dabei ruft der Client/Raspberry Pi das Frontend über den NGINX Service auf.
Als Frontend haben wir uns für React entschieden, da es ein sehr umfangreiches und dennoch einfach zu erlernendes Framework ist.
React wird im Produktivsystem als statische Seite von NGINX gehostet.
Zusätzlich wird auf dem Nginx Server eine `/api` Route definiert, die dann einen Proxy zum Backend macht.
Das Backend ist ein Express Server, der in NodeJS läuft.
Das Backend übernimmt also die Geschäftslogik.  
Der andere Docker Container dient als Persistence Layer oder auch Data Access Layer, welcher mit der lokalen internen Datenbank PostgreSQL kommuniziert und Daten an das Backend zurückschickt. Das Backend sendet diese auf Anfrage an das Frontend.
Dieses verwaltet dann z.B. Logins oder Abfragen des Frontends in Form von normalen HTML-Abfragen.
Da die SPLAN Datenbank eine PostgreSQL Datenbank ist, verwenden wir auch eine PostgreSQL Datenbank für unsere Daten.

## Entwicklungsumgebung

Unsere Entwicklungsumgebung basiert auf Gitlab und Docker.
Wir arbeiten im Polyrepro-Stil.
Da sich alle Gruppenmitglieder in sehr unterschiedlichen Entwicklungsstadien befinden, haben wir uns für vscode als IDE entschieden.
Dort profitieren wir von dem Feature [Dev Container](https://code.visualstudio.com/docs/devcontainers/containers), das es uns ermöglicht für jeden eine Entwicklungsumgebung zu schaffen, die dem Produktivsystem sehr ähnlich ist.
