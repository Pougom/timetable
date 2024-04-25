-- create swt schema in DB
CREATE SCHEMA swt;
--
-- PostgreSQL database dump
--

-- Dumped from database version 16.2 (Homebrew)
-- Dumped by pg_dump version 16.2 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: swt; Type: TABLE; Schema: public; Owner: swt
--

CREATE TABLE public.swt (
    "time" time without time zone NOT NULL,
    event character varying(255) NOT NULL,
    lecturer character varying(255),
    semester character varying(100) NOT NULL,
    room character varying(100),
    comment text,
    date date NOT NULL
);


ALTER TABLE public.swt OWNER TO swt;

--
-- Data for Name: swt; Type: TABLE DATA; Schema: public; Owner: swt
--

COPY public.swt ("time", event, lecturer, semester, room, comment, date) FROM stdin;
10:00:00	Datenbanken Grundlagen	Prof. Maria Musterfrau	SoSe 2024	Raum 202	Keine Vorkenntnisse benötigt	2024-04-22
12:00:00	Theoretische Informatik	Dr. Emil Beispiel	SoSe 2024	Raum 105	Vorlesung findet alle zwei Wochen statt	2024-04-22
14:00:00	Webentwicklung	Dr. Anna Beispielhaft	SoSe 2024	Raum 304	Projektarbeit wird benötigt	2024-04-22
16:00:00	Künstliche Intelligenz	Prof. Julian Klarname	SoSe 2024	Raum 201	Teilnahme am KI-Wettbewerb möglich	2024-04-24
08:00:00	Einführung in die Informatik	Dr. Max Mustermann	SoSe 2024	Raum 101	Bitte Laptop mitbringen	2024-04-23
\.


--
-- Name: swt swt_pkey; Type: CONSTRAINT; Schema: public; Owner: wilfried
--

ALTER TABLE ONLY public.swt
    ADD CONSTRAINT swt_pkey PRIMARY KEY (event, "time", semester);


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: pg_database_owner
--

GRANT ALL ON SCHEMA public TO swt;


--
-- Name: TABLE swt; Type: ACL; Schema: public; Owner: swt
--

GRANT ALL ON TABLE public.swt TO swt;


--
-- PostgreSQL database dump complete
--

