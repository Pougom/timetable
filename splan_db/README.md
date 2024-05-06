# StarPlan DB

## Aufbau

Starplan ist auf den Hochschul betrieb optimiert.
Es organsiert sich deshalb durch Semester (Planungseinheiten), Lehrveranstaltungen und Personen.
Grundlegende Programm Einrichtungsfunktionen sind in der [Programm Dokumentation](https://www.progotec.de/site/splandok/Verwaltung_von_Stammdaten#Lehrveranstaltungen) zu finden.

### Semester

![Semester Erstellung](./planungseinheit-b1-17081814-700px.png)
Für ein Semester [**_planning_unit_**] sind folgende relevanten Daten definiert:

- Kürzel [_short_name_]
- Name [_name_]
- Zyklus (Winter-/Sommersemester; Winter=0, Sommer=1) [_cycle_in_year_]
- Anfang des Planungszeitraums (Semesterbeginn) [_planning_unit_begin_date_]
- Ende des Planungszeitraums (Semesterende) [_planning_unit_end_date_]
- Anfang des Vorlesungszeitraums (Vorlesungsbeginn) [_begin_of_lecture_date_]
- Ende des Vorlesungszeitraums (Vorlesungsende) [_end_of_lecture_date_]
- Anzahl Vorlesungswochen (_Wahrscheinlich berechnet_) [_effective_lecture_weeks_]
- Hinweise [_system_notes_]
- Die Westfälische Hochschule hat für jeden Standort jeweils ein eigenes Semester angelegt.

Beispiel Query für Semester:

```sql
SELECT id, version, short_name, name, begin_of_lecture_date, end_of_lecture_date, cycle_in_year
FROM splan.planning_unit
ORDER BY begin_of_lecture_date DESC, short_name;
```

### Campusse

Für jedes Semester ist eine Standard Campus festgelegt.
Die Campusse sind unter **_Location_** angelegt.

Für einen Standort sind folgende relevanten Daten definiert:
- Name [_name_]
- Kürzel [_short_name_]

Beispiel Query für Standorte:
```sql
SELECT id, name, short_name
FROM splan.location;
```

### Personen

Programm Doku für [Personen](https://www.progotec.de/site/splandok/Verwaltung_von_Stammdaten#Personen) oder [Benutzer](https://www.progotec.de/site/splandok/Verwaltung_von_Stammdaten#Benutzer)
Benutzer sind Personen zugeordnet; einer Person können mehrere Benutzer zugeordnet sein. So kann man sich als gleiche Person auch in unterschiedliche Rollen bei StarPlan anmelden.

### Lehrveranstaltungen

Im Programm werden Lehrveranstaltungen folgender Maßen eingerichtet:
![Lehrveranstaltungen](./lehrveranstaltungen-s5-01074214.png)
Veranstaltungen werden über mehrere Relationen definiert.
