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


### Diagramm splan

![splan_diagramm](./splan_diagramm.drawio.svg)


### start_time und end_time in Zeitstempel umwandeln
sie werden erstmal in Minuten umgewandelt, dann in Zeitstempel
Beispiel sql Query
```sql
    SELECT DISTINCT a.start_date,
        to_timestamp((a.start_time * 60)) as start_time,
        a.end_date,
        to_timestamp((a.end_time * 60))   as end_time
```

### Verbindung zwischen Tabellen 

- Tabellen share_of_lecture und Person
  
  Beispiel 
  ```sql
     FROM splan.share_of_lecture sl
        JOIN splan.person p
        ON sl.person_id = p.id
  ``` 
    Dieser Teil der Abfrage gibt an, dass die Daten aus der Tabelle splan.share_of_lecture stammen.
    sl ist ein Alias (eine Abkürzung) für diese Tabelle


- Tabellen appointment, room, building, physical_happening, physical_happening_belongs_to_planning_group_and_org_lecture, org_lecture, planning_group, planning_unit
  
  Beispiel
  ````sql
    FROM splan.appointment a
       JOIN splan.room r ON r.id = a.room_id
       JOIN splan.building b ON r.building_id = b.id
       JOIN splan.physical_happening ph ON ph.id = a.physical_happening_id
       JOIN splan.physical_happening_belongs_to_planning_group_and_org_lecture phpgo
            ON phpgo.physical_happening_id = ph.id
       JOIN splan.org_lecture ol ON phpgo.org_lecture_id = ol.id
       JOIN splan.planning_group pg ON phpgo.planning_group_id = pg.id
       JOIN splan.planning_unit pu on pu.id = ph.planning_unit_id
  ````


### Schlüsselwörter

- Select Distinct =>  wird verwendet, um Spalten zurückzugeben, jedoch nur eindeutige (nicht duplizierte) Zeilen.
  
- From: Gibt die Tabelle(n) an, aus der/dem die Daten abgerufen werden.
  
- ON: Verwendet in JOIN-Anweisungen, um die Verknüpfungsbedingungen zwischen Tabellen zu definieren.
  
- Select string agg: string_agg ist eine Funktion, die in SQL verwendet wird, um eine Liste von Zeichenfolgen in einer einzelnen Zeichenfolge zusammenzufassen, getrennt durch ein angegebenes Trennzeichen
  
- Where: Verwendet, um Bedingungen zu definieren, die die zurückgegebenen Datensätze filtern.
  
- Join: Verwendet, um Datensätze aus zwei oder mehr Tabellen basierend auf einer verwandten Spalte zu kombinieren.
  
- Group by: Gruppiert Zeilen, die gleiche Werte in den angegebenen Spalten haben
  
- As lecture => Das Ergebnis der inneren Abfrage wird als 'lecture' aliasiert und kann in der äußeren Abfrage weiterverwendet werden.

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





