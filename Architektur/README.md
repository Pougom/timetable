# Programm Architektur

![Architektur Diagramm](./Architektur.drawio.svg)

## Beschreibung:
Der Client interagiert über die Virtuelle Maschine mit den Diensten, die auf dem lokalen Photon OS Server liegen.
Beim ausführen des Projektes werden Docker Container intiiert. Eins für den NGINX Service mit dem Frontend und eins fürs Backend, wobei das Backend aus zwei weiteren Docker Container entsteht.  
Der Aufruf von außen erreicht den NGINX Service, welcher das React Projekt baut.  
Die Docker Container im Backend werden unterteilt in das Backend und die APP DB, der lokale Speicher.    
Das Backend verarbeitet Daten mit der Middleware Express, welche über die `/api`-Route erreichbar ist.  
Das Backend übernimmt also die Business Logik.  
Der andere Docker Container dient als Persistence Layer oder auch Datenzugriffsschicht, welcher mit der lokalen innenliegenden Datenbank PostgreSQL kommuniziert und Daten zurück an das Backend schickt. Das Backend schickt diese bei Abfrage an das Frontend. 
Das Backend bestehend aus NodeJs und Express und fungiert als Bindeglied zwischen der Splan Datenbank und der lokalen App Datenbank.
