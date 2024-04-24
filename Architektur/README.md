# Programm Architektur

![Architektur Diagramm](./Architektur.drawio.svg)

## Beschreibung:
Der Client interagiert über die Virtuelle Maschine mit den Diensten, die auf dem lokalen Photon OS Server liegen.  
Der innen liegende NGINX Container hostet für den Aufruf von außen, das gebaute React Projekt.  
Außerdem kann über die `/api` Route das Backend erreicht werden, welches ebenso in einem eigenen Docker Container aufgesetzt wurde.   
Das Backend ist das Bindeglied zwischen der Splan Datenbank und der lokalen App Datenbank.
