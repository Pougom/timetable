--
-- Name: swt; Type: TABLE; Schema: public; Owner: swt
--

CREATE TABLE public.timetable (
    "time" time without time zone NOT NULL,
    event character varying(255) NOT NULL,
    lecturer character varying(255),
    semester character varying(100) NOT NULL,
    room character varying(100),
    comment text,
    date date NOT NULL
);

--
-- Data for Name: timetable; Type: TABLE DATA; Schema: public; Owner: swt
--

COPY public.timetable ("time", event, lecturer, semester, room, comment, date) FROM stdin;
10:00:00	Datenbanken Grundlagen	Prof. Maria Musterfrau	SoSe 2024	Raum 202	Keine Vorkenntnisse benötigt	2024-04-22
12:00:00	Theoretische Informatik	Dr. Emil Beispiel	SoSe 2024	Raum 105	Vorlesung findet alle zwei Wochen statt	2024-04-22
14:00:00	Webentwicklung	Dr. Anna Beispielhaft	SoSe 2024	Raum 304	Projektarbeit wird benötigt	2024-04-22
16:00:00	Künstliche Intelligenz	Prof. Julian Klarname	SoSe 2024	Raum 201	Teilnahme am KI-Wettbewerb möglich	2024-04-24
08:00:00	Einführung in die Informatik	Dr. Max Mustermann	SoSe 2024	Raum 101	Bitte Laptop mitbringen	2024-04-23
\.

--
-- Name: swt swt_pkey; Type: CONSTRAINT; Schema: public; Owner: wilfried
--
ALTER TABLE ONLY public.timetable
    ADD CONSTRAINT swt_pkey PRIMARY KEY (event, "time", semester);
