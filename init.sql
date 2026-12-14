--
-- PostgreSQL database dump
--

\restrict sww9qPf80IQ8sBayr3XDSwpglAohyFqFCEwCFhafubqFOyChSuqPDRBklV7uqfJ

-- Dumped from database version 18.0
-- Dumped by pg_dump version 18.0

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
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
-- Name: Bookings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Bookings" (
    "Id" integer NOT NULL,
    "UserId" integer NOT NULL,
    "CarId" integer NOT NULL,
    "ServiceId" integer NOT NULL,
    "Date" character varying(50) NOT NULL,
    "Time" character varying(20) NOT NULL,
    "Status" character varying(50) DEFAULT 'pending'::character varying NOT NULL,
    "MechanicId" integer,
    "CreatedAt" timestamp without time zone DEFAULT now()
);


--
-- Name: Bookings_Id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public."Bookings_Id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: Bookings_Id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public."Bookings_Id_seq" OWNED BY public."Bookings"."Id";


--
-- Name: Cars; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Cars" (
    "Id" integer NOT NULL,
    "UserId" integer NOT NULL,
    "Brand" character varying(100) NOT NULL,
    "Model" character varying(100) NOT NULL,
    "Year" integer NOT NULL,
    "Plate" character varying(50) NOT NULL,
    "Specs" text
);


--
-- Name: Cars_Id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public."Cars_Id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: Cars_Id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public."Cars_Id_seq" OWNED BY public."Cars"."Id";


--
-- Name: Mechanics; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Mechanics" (
    "Id" integer NOT NULL,
    "Name" character varying(100) NOT NULL,
    "Specialty" character varying(200)
);


--
-- Name: Mechanics_Id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public."Mechanics_Id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: Mechanics_Id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public."Mechanics_Id_seq" OWNED BY public."Mechanics"."Id";


--
-- Name: Services; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Services" (
    "Id" integer NOT NULL,
    "Title" character varying(255) NOT NULL,
    "Description" text,
    "Category" character varying(100) NOT NULL,
    "Duration" character varying(50) NOT NULL,
    "Price" character varying(100) NOT NULL,
    "Keywords" text
);


--
-- Name: Services_Id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public."Services_Id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: Services_Id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public."Services_Id_seq" OWNED BY public."Services"."Id";


--
-- Name: Users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Users" (
    "Id" integer NOT NULL,
    "Email" character varying(255) NOT NULL,
    "Login" character varying(100) NOT NULL,
    "Password" character varying(255) NOT NULL,
    "Role" character varying(50) DEFAULT 'Client'::character varying NOT NULL
);


--
-- Name: Users_Id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public."Users_Id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: Users_Id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public."Users_Id_seq" OWNED BY public."Users"."Id";


--
-- Name: Bookings Id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bookings" ALTER COLUMN "Id" SET DEFAULT nextval('public."Bookings_Id_seq"'::regclass);


--
-- Name: Cars Id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Cars" ALTER COLUMN "Id" SET DEFAULT nextval('public."Cars_Id_seq"'::regclass);


--
-- Name: Mechanics Id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Mechanics" ALTER COLUMN "Id" SET DEFAULT nextval('public."Mechanics_Id_seq"'::regclass);


--
-- Name: Services Id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Services" ALTER COLUMN "Id" SET DEFAULT nextval('public."Services_Id_seq"'::regclass);


--
-- Name: Users Id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Users" ALTER COLUMN "Id" SET DEFAULT nextval('public."Users_Id_seq"'::regclass);


--
-- Data for Name: Bookings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Bookings" ("Id", "UserId", "CarId", "ServiceId", "Date", "Time", "Status", "MechanicId", "CreatedAt") FROM stdin;
1	1	1	1	17.06.2026	09:30	confirmed	1	2026-11-21 00:02:00.449366
2	1	1	4	18.06.2026	11:00	pending	2	2026-11-21 00:02:00.449366
3	2	3	2	17.06.2026	13:30	confirmed	1	2026-11-21 00:02:00.449366
4	3	4	3	19.06.2026	10:00	pending	3	2026-11-21 00:02:00.449366
5	4	5	6	20.06.2026	15:00	pending	\N	2026-11-27 01:01:12.049949
6	1	6	3	20.06.2026	16:30	confirmed	2	2026-11-27 01:05:24.134618
7	5	7	5	17.06.2026	11:00	pending	\N	2026-12-03 11:25:31.986578
8	7	8	1	17.06.2026	15:00	confirmed	2	2026-12-03 12:04:27.347946
9	8	9	4	16.06.2026	09:30	pending	\N	2026-12-03 20:05:35.655604
\.


--
-- Data for Name: Cars; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Cars" ("Id", "UserId", "Brand", "Model", "Year", "Plate", "Specs") FROM stdin;
1	1	Toyota	Camry	2019	А543ВМ 197	Серебристый • 2.5 л
2	1	Ford	Focus 3	2010	Е141КН 197	Матово-черный • 1.5 л
3	2	Honda	Civic	2018	В221КР 199	Синий • 1.8 л
4	3	Renault	Logan	2020	С333СН 77	Белый • 1.6 л
5	4	BMW	X5	2021	М777ММ 77	Черный • 3.0 л турбо
6	1	Mercedes Benz	G65	2023	A548BM 54	
7	5	Lada	Granta	2016	Е865МХ 56	
8	7	Lada	Vesta	2019	Е865МХ 56	
9	8	Mitsubisi	Lancer Evo 10	2019	С845КХ 54	
\.


--
-- Data for Name: Mechanics; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Mechanics" ("Id", "Name", "Specialty") FROM stdin;
1	Виктор Громов	Двигатель и тормоза
2	Роман Зайцев	Масло и фильтры
3	Евгений Фролов	Шины и регулировка
\.


--
-- Data for Name: Services; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Services" ("Id", "Title", "Description", "Category", "Duration", "Price", "Keywords") FROM stdin;
1	Компьютерное диагностическое сканирование	Полное электронное сканирование систем.	ДИАГНОСТИКА ДВИГАТЕЛЯ	45 минут	4000 - 6000 ₽	диагностика
2	Замена передних тормозных колодок	Керамические колодки премиум-класса.	ТОРМОЗА И РОТОРЫ	1.5 часа	6500 - 10000 ₽	тормоза
3	Лазерная регулировка с 4 колесами	Оптическая калибровка схождения.	ШИНЫ И РЕГУЛИРОВКА	1 час	5000 - 7500 ₽	развал
4	Промывка и замена синтетического масла	Замена фильтра и масла.	ДИАГНОСТИКА ДВИГАТЕЛЯ	30 минут	3500 - 6500 ₽	масло
5	Диагностика и установка аккумулятора	Нагрузочное испытание.	СИСТЕМЫ ЭЛЕКТРИКИ	45 минут	7500 - 12000 ₽	аккумулятор
6	Заправка газом кондиционера	Удаление влаги и заправка хладагента.	СИСТЕМЫ ЭЛЕКТРИКИ	1 час	5500 - 9000 ₽	кондиционер
\.


--
-- Data for Name: Users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Users" ("Id", "Email", "Login", "Password", "Role") FROM stdin;
1	anton@example.com	Антон Петров	123456	Client
2	artem@example.com	Артем Соколов	123456	Client
3	elena@example.com	Елена Новикова	123456	Client
4	andrey.popov@example.com	Андрей Попов	123456	Client
5	sasha@mail.ru	Александр Быстров	123456	Client
6	string	авававав	♥	Client
7	dima@mail.ru	Дмитрий Быстров	123456	Client
8	polina@mail.ru	Полина Нейт	123456	Client
\.


--
-- Name: Bookings_Id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Bookings_Id_seq"', 9, true);


--
-- Name: Cars_Id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Cars_Id_seq"', 9, true);


--
-- Name: Mechanics_Id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Mechanics_Id_seq"', 3, true);


--
-- Name: Services_Id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Services_Id_seq"', 6, true);


--
-- Name: Users_Id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Users_Id_seq"', 8, true);


--
-- Name: Bookings Bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bookings"
    ADD CONSTRAINT "Bookings_pkey" PRIMARY KEY ("Id");


--
-- Name: Cars Cars_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Cars"
    ADD CONSTRAINT "Cars_pkey" PRIMARY KEY ("Id");


--
-- Name: Mechanics Mechanics_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Mechanics"
    ADD CONSTRAINT "Mechanics_pkey" PRIMARY KEY ("Id");


--
-- Name: Services Services_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Services"
    ADD CONSTRAINT "Services_pkey" PRIMARY KEY ("Id");


--
-- Name: Users Users_Email_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_Email_key" UNIQUE ("Email");


--
-- Name: Users Users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_pkey" PRIMARY KEY ("Id");


--
-- Name: Bookings Bookings_CarId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bookings"
    ADD CONSTRAINT "Bookings_CarId_fkey" FOREIGN KEY ("CarId") REFERENCES public."Cars"("Id") ON DELETE CASCADE;


--
-- Name: Bookings Bookings_MechanicId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bookings"
    ADD CONSTRAINT "Bookings_MechanicId_fkey" FOREIGN KEY ("MechanicId") REFERENCES public."Mechanics"("Id") ON DELETE SET NULL;


--
-- Name: Bookings Bookings_ServiceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bookings"
    ADD CONSTRAINT "Bookings_ServiceId_fkey" FOREIGN KEY ("ServiceId") REFERENCES public."Services"("Id") ON DELETE CASCADE;


--
-- Name: Bookings Bookings_UserId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bookings"
    ADD CONSTRAINT "Bookings_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES public."Users"("Id") ON DELETE CASCADE;


--
-- Name: Cars Cars_UserId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Cars"
    ADD CONSTRAINT "Cars_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES public."Users"("Id") ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict sww9qPf80IQ8sBayr3XDSwpglAohyFqFCEwCFhafubqFOyChSuqPDRBklV7uqfJ

