--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-05-21 15:41:33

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
-- TOC entry 217 (class 1259 OID 24579)
-- Name: beoordelingen; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.beoordelingen (
    id integer NOT NULL,
    gebruiker_id integer,
    bron_id integer,
    waarde integer,
    gegeven_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT beoordelingen_waarde_check CHECK (((waarde >= 1) AND (waarde <= 5)))
);


ALTER TABLE public.beoordelingen OWNER TO postgres;

--
-- TOC entry 218 (class 1259 OID 24584)
-- Name: beoordelingen_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.beoordelingen_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.beoordelingen_id_seq OWNER TO postgres;

--
-- TOC entry 4979 (class 0 OID 0)
-- Dependencies: 218
-- Name: beoordelingen_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.beoordelingen_id_seq OWNED BY public.beoordelingen.id;


--
-- TOC entry 219 (class 1259 OID 24585)
-- Name: bronnen; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bronnen (
    id integer NOT NULL,
    titel character varying(255) NOT NULL,
    beschrijving text,
    type character varying(50),
    url text,
    afbeelding_url text,
    gebruiker_id integer,
    aangemaakt_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    "like" integer,
    dislike integer,
    isbn character varying
);


ALTER TABLE public.bronnen OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 24591)
-- Name: bronnen_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bronnen_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bronnen_id_seq OWNER TO postgres;

--
-- TOC entry 4980 (class 0 OID 0)
-- Dependencies: 220
-- Name: bronnen_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bronnen_id_seq OWNED BY public.bronnen.id;


--
-- TOC entry 221 (class 1259 OID 24592)
-- Name: bronnen_tags; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bronnen_tags (
    id integer NOT NULL,
    bron_id integer,
    tag_id integer
);


ALTER TABLE public.bronnen_tags OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 24595)
-- Name: bronnen_tags_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bronnen_tags_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bronnen_tags_id_seq OWNER TO postgres;

--
-- TOC entry 4981 (class 0 OID 0)
-- Dependencies: 222
-- Name: bronnen_tags_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bronnen_tags_id_seq OWNED BY public.bronnen_tags.id;


--
-- TOC entry 223 (class 1259 OID 24596)
-- Name: favorieten; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.favorieten (
    id integer NOT NULL,
    gebruiker_id integer,
    bron_id integer,
    toegevoegd_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.favorieten OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 24600)
-- Name: favorieten_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.favorieten_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.favorieten_id_seq OWNER TO postgres;

--
-- TOC entry 4982 (class 0 OID 0)
-- Dependencies: 224
-- Name: favorieten_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.favorieten_id_seq OWNED BY public.favorieten.id;


--
-- TOC entry 225 (class 1259 OID 24601)
-- Name: geblokkeerde_emails; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.geblokkeerde_emails (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    reden text,
    geblokkeerd_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.geblokkeerde_emails OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 24607)
-- Name: geblokkeerde_emails_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.geblokkeerde_emails_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.geblokkeerde_emails_id_seq OWNER TO postgres;

--
-- TOC entry 4983 (class 0 OID 0)
-- Dependencies: 226
-- Name: geblokkeerde_emails_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.geblokkeerde_emails_id_seq OWNED BY public.geblokkeerde_emails.id;


--
-- TOC entry 227 (class 1259 OID 24608)
-- Name: gebruikers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.gebruikers (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    wachtwoord_hash text NOT NULL,
    displaynaam character varying(100),
    is_admin boolean DEFAULT false,
    aangemaakt_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    status integer DEFAULT 0 NOT NULL,
    CONSTRAINT gebruikers_email_check CHECK (((email)::text ~~ '%@hr.nl'::text))
);


ALTER TABLE public.gebruikers OWNER TO postgres;

--
-- TOC entry 4984 (class 0 OID 0)
-- Dependencies: 227
-- Name: COLUMN gebruikers.status; Type: COMMENT; Schema: public; Owner: postgres
--

COMMENT ON COLUMN public.gebruikers.status IS '0=in afwachting
1=goedgekeurd
2=afgekeurd';


--
-- TOC entry 228 (class 1259 OID 24616)
-- Name: gebruikers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.gebruikers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.gebruikers_id_seq OWNER TO postgres;

--
-- TOC entry 4985 (class 0 OID 0)
-- Dependencies: 228
-- Name: gebruikers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.gebruikers_id_seq OWNED BY public.gebruikers.id;


--
-- TOC entry 229 (class 1259 OID 24617)
-- Name: tags; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tags (
    id integer NOT NULL,
    naam character varying(100) NOT NULL
);


ALTER TABLE public.tags OWNER TO postgres;

--
-- TOC entry 230 (class 1259 OID 24620)
-- Name: tags_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tags_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tags_id_seq OWNER TO postgres;

--
-- TOC entry 4986 (class 0 OID 0)
-- Dependencies: 230
-- Name: tags_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tags_id_seq OWNED BY public.tags.id;


--
-- TOC entry 4772 (class 2604 OID 24621)
-- Name: beoordelingen id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen ALTER COLUMN id SET DEFAULT nextval('public.beoordelingen_id_seq'::regclass);


--
-- TOC entry 4774 (class 2604 OID 24622)
-- Name: bronnen id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen ALTER COLUMN id SET DEFAULT nextval('public.bronnen_id_seq'::regclass);


--
-- TOC entry 4776 (class 2604 OID 24623)
-- Name: bronnen_tags id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags ALTER COLUMN id SET DEFAULT nextval('public.bronnen_tags_id_seq'::regclass);


--
-- TOC entry 4777 (class 2604 OID 24624)
-- Name: favorieten id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten ALTER COLUMN id SET DEFAULT nextval('public.favorieten_id_seq'::regclass);


--
-- TOC entry 4779 (class 2604 OID 24625)
-- Name: geblokkeerde_emails id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geblokkeerde_emails ALTER COLUMN id SET DEFAULT nextval('public.geblokkeerde_emails_id_seq'::regclass);


--
-- TOC entry 4781 (class 2604 OID 24626)
-- Name: gebruikers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gebruikers ALTER COLUMN id SET DEFAULT nextval('public.gebruikers_id_seq'::regclass);


--
-- TOC entry 4785 (class 2604 OID 24627)
-- Name: tags id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags ALTER COLUMN id SET DEFAULT nextval('public.tags_id_seq'::regclass);


--
-- TOC entry 4960 (class 0 OID 24579)
-- Dependencies: 217
-- Data for Name: beoordelingen; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.beoordelingen (id, gebruiker_id, bron_id, waarde, gegeven_op) FROM stdin;
\.


--
-- TOC entry 4962 (class 0 OID 24585)
-- Dependencies: 219
-- Data for Name: bronnen; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bronnen (id, titel, beschrijving, type, url, afbeelding_url, gebruiker_id, aangemaakt_op, "like", dislike, isbn) FROM stdin;
3	Fysiologie van de Nier	Diepgaande blik op renale functies	boek	https://example.com/nier	https://example.com/nier.jpg	1	2025-05-17 14:59:44.421482	0	0	\N
4	Fysiologie van de Nier	Diepgaande blik op renale functies	boek	https://example.com/nier	https://example.com/nier.jpg	1	2025-05-17 15:19:40.520054	0	0	\N
5	Anatomie van het hart	Een uitgebreid overzicht van de hartanatomie.	boek	https://voorbeeld.nl/boek.pdf	https://example.com/nier.jpg	1	2025-05-19 21:30:24.050673	0	0	9789012345678
8	Anatomie van het hart	\N	boek	https://voorbeeld.nl/boek.pdf	https://example.com/nier.jpg	1	2025-05-19 21:31:21.165619	0	0	9789012345678
13	python		boek	\N	https://example.com/nier.jpg	1	2025-05-19 21:37:41.795287	0	0	1234567890987
14	Python	Python	boek	\N	https://example.com/nier.jpg	1	2025-05-19 21:37:57.565086	0	0	1234567890987
15	Hihi	Hihi	video	Www.hihi.nl	https://example.com/nier.jpg	1	2025-05-19 21:38:35.384464	0	0	\N
16	Anatomie van het hart	\N	boek	https://voorbeeld.nl/boek.pdf	https://example.com/nier.jpg	1	2025-05-21 14:06:28.478132	0	0	9789012345678
\.


--
-- TOC entry 4964 (class 0 OID 24592)
-- Dependencies: 221
-- Data for Name: bronnen_tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bronnen_tags (id, bron_id, tag_id) FROM stdin;
1	3	1
2	4	1
3	5	1
4	5	7
5	5	3
6	8	1
7	8	7
8	8	3
9	13	1
10	14	1
11	15	13
12	16	1
13	16	7
14	16	3
\.


--
-- TOC entry 4966 (class 0 OID 24596)
-- Dependencies: 223
-- Data for Name: favorieten; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.favorieten (id, gebruiker_id, bron_id, toegevoegd_op) FROM stdin;
\.


--
-- TOC entry 4968 (class 0 OID 24601)
-- Dependencies: 225
-- Data for Name: geblokkeerde_emails; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.geblokkeerde_emails (id, email, reden, geblokkeerd_op) FROM stdin;
\.


--
-- TOC entry 4970 (class 0 OID 24608)
-- Dependencies: 227
-- Data for Name: gebruikers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.gebruikers (id, email, wachtwoord_hash, displaynaam, is_admin, aangemaakt_op, status) FROM stdin;
1	test@hr.nl	test123	Jane Doe	f	2025-04-20 17:43:20.548569	0
5	admin@hr.nl	scrypt:32768:8:1$AOII5luYBzW8RhjV$c4d7db2ad350f54cac24f8726fd2ffd2caf20e6ea7fa2f13430475141c415598cc7b2b6f14205f9a0b01ff1b3fc9fd8843129f4152699c973eb59851e467783d	Alice	t	2025-04-23 18:37:01.998753	0
6	admin2@hr.nl	scrypt:32768:8:1$FzG8VgA9aLFkGoIV$1555077bbebc00cd452130f665d63647705343d9d670567aecd896795cde74243c13ef9042a3ccc563cb39309d9f75a06080213da4ab7cb84e3e59ced1bcb84a	Flora	t	2025-05-03 15:19:46.404747	0
8	test4@hr.nl	scrypt:32768:8:1$aYjZjIw41ZaUtYtb$b616bfdf33b63d512ef8754e049d5ceebda6554ed419aa14891c6bab9c3ae6d2d6e6a972682324b92bab44a64012ce8181516823aa8dde11eb1352ec02229a43	Test	f	2025-05-03 15:40:11.63134	0
9	flora@hr.nl	scrypt:32768:8:1$i69ZH1xDEPCDXs52$058d7b7d30e317dc0cab503bfa2191909091598108e527c052203c59285fa3c41a862e6413143222c1ac2c0dc0a1bb88386c267cf5aa9c9cb30aebaedc0f5877	flora	f	2025-05-03 18:07:15.259949	0
10	dora@hr.nl	scrypt:32768:8:1$S86LFpyTRlFjxMe1$a430a9bb26d728a5517e9e29f52494234e7f24e93fd84183261e389af89e0c8b91eb2a2fa62175bb218728a7c76ae9c897eea8a7ffafda0e933d49df4dc9be6b	Dora	f	2025-05-03 18:10:30.349155	0
11	Morty@hr.nl	scrypt:32768:8:1$bWVGrdbML5iZIpOE$3ab1b2f137b625763fb5e02111a815df28ba5de32b2c7770d9b5b40fc750f69d250cee9ea14552b98dae8fc8d8a2993631229c67f028c8c6f3e21195b46ef6a5	Rick	f	2025-05-03 18:21:09.004758	0
12	henk@hr.nl	scrypt:32768:8:1$GWwKuXnmaFNMwFLr$e732324e8018ecaa35ebfb50589c3dee45653b63681d4dd366e3107b7cfbaeace638624b56a3a97da2f8f78a2da43af3786d29db6ca49b717448476b7899d35a	Henk	f	2025-05-03 18:24:39.064963	0
13	test6@hr.nl	scrypt:32768:8:1$0CscKxSy06rLJlPh$9a61a370af3136b3a612be3631570b2004d0a64df69bf19ecda65ce0ee32c5dd3b28a24e5bc71e8004eb385e54486e89887066f8b57d1c5a6ffb4feeaf510900	Test	f	2025-05-06 14:39:51.888104	0
14	roos@hr.nl	scrypt:32768:8:1$PfUuABGMF9cRMnST$bccfa0a85efb82aa9db61a1f4bbfa080f814cbb88f8a69fed85c1ac26583c96c799928d92f62d5f527542bde719920132f82ce409f15f861335154afbd59acf7	roos	f	2025-05-17 14:00:28.859805	0
\.


--
-- TOC entry 4972 (class 0 OID 24617)
-- Dependencies: 229
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tags (id, naam) FROM stdin;
1	python
13	Docker
11	Jinja
12	Javascript
10	PostgreSQL
7	Flask
6	HTML
2	Linux
5	React Native
4	React
9	SQLite
3	CSS
\.


--
-- TOC entry 4987 (class 0 OID 0)
-- Dependencies: 218
-- Name: beoordelingen_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.beoordelingen_id_seq', 1, false);


--
-- TOC entry 4988 (class 0 OID 0)
-- Dependencies: 220
-- Name: bronnen_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bronnen_id_seq', 16, true);


--
-- TOC entry 4989 (class 0 OID 0)
-- Dependencies: 222
-- Name: bronnen_tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bronnen_tags_id_seq', 14, true);


--
-- TOC entry 4990 (class 0 OID 0)
-- Dependencies: 224
-- Name: favorieten_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.favorieten_id_seq', 1, false);


--
-- TOC entry 4991 (class 0 OID 0)
-- Dependencies: 226
-- Name: geblokkeerde_emails_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.geblokkeerde_emails_id_seq', 1, false);


--
-- TOC entry 4992 (class 0 OID 0)
-- Dependencies: 228
-- Name: gebruikers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.gebruikers_id_seq', 15, true);


--
-- TOC entry 4993 (class 0 OID 0)
-- Dependencies: 230
-- Name: tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tags_id_seq', 1, false);


--
-- TOC entry 4789 (class 2606 OID 24629)
-- Name: beoordelingen beoordelingen_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen
    ADD CONSTRAINT beoordelingen_pkey PRIMARY KEY (id);


--
-- TOC entry 4791 (class 2606 OID 24631)
-- Name: bronnen bronnen_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen
    ADD CONSTRAINT bronnen_pkey PRIMARY KEY (id);


--
-- TOC entry 4793 (class 2606 OID 24633)
-- Name: bronnen_tags bronnen_tags_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags
    ADD CONSTRAINT bronnen_tags_pkey PRIMARY KEY (id);


--
-- TOC entry 4795 (class 2606 OID 24635)
-- Name: favorieten favorieten_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten
    ADD CONSTRAINT favorieten_pkey PRIMARY KEY (id);


--
-- TOC entry 4797 (class 2606 OID 24637)
-- Name: geblokkeerde_emails geblokkeerde_emails_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geblokkeerde_emails
    ADD CONSTRAINT geblokkeerde_emails_email_key UNIQUE (email);


--
-- TOC entry 4799 (class 2606 OID 24639)
-- Name: geblokkeerde_emails geblokkeerde_emails_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geblokkeerde_emails
    ADD CONSTRAINT geblokkeerde_emails_pkey PRIMARY KEY (id);


--
-- TOC entry 4801 (class 2606 OID 24641)
-- Name: gebruikers gebruikers_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gebruikers
    ADD CONSTRAINT gebruikers_email_key UNIQUE (email);


--
-- TOC entry 4803 (class 2606 OID 24643)
-- Name: gebruikers gebruikers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gebruikers
    ADD CONSTRAINT gebruikers_pkey PRIMARY KEY (id);


--
-- TOC entry 4805 (class 2606 OID 24645)
-- Name: tags tags_naam_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT tags_naam_key UNIQUE (naam);


--
-- TOC entry 4807 (class 2606 OID 24647)
-- Name: tags tags_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT tags_pkey PRIMARY KEY (id);


--
-- TOC entry 4808 (class 2606 OID 24648)
-- Name: beoordelingen beoordelingen_bron_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen
    ADD CONSTRAINT beoordelingen_bron_id_fkey FOREIGN KEY (bron_id) REFERENCES public.bronnen(id) ON DELETE CASCADE;


--
-- TOC entry 4809 (class 2606 OID 24653)
-- Name: beoordelingen beoordelingen_gebruiker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen
    ADD CONSTRAINT beoordelingen_gebruiker_id_fkey FOREIGN KEY (gebruiker_id) REFERENCES public.gebruikers(id) ON DELETE CASCADE;


--
-- TOC entry 4810 (class 2606 OID 24658)
-- Name: bronnen bronnen_gebruiker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen
    ADD CONSTRAINT bronnen_gebruiker_id_fkey FOREIGN KEY (gebruiker_id) REFERENCES public.gebruikers(id) ON DELETE CASCADE;


--
-- TOC entry 4811 (class 2606 OID 24663)
-- Name: bronnen_tags bronnen_tags_bron_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags
    ADD CONSTRAINT bronnen_tags_bron_id_fkey FOREIGN KEY (bron_id) REFERENCES public.bronnen(id) ON DELETE CASCADE;


--
-- TOC entry 4812 (class 2606 OID 24668)
-- Name: bronnen_tags bronnen_tags_tag_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags
    ADD CONSTRAINT bronnen_tags_tag_id_fkey FOREIGN KEY (tag_id) REFERENCES public.tags(id) ON DELETE CASCADE;


--
-- TOC entry 4813 (class 2606 OID 24673)
-- Name: favorieten favorieten_bron_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten
    ADD CONSTRAINT favorieten_bron_id_fkey FOREIGN KEY (bron_id) REFERENCES public.bronnen(id) ON DELETE CASCADE;


--
-- TOC entry 4814 (class 2606 OID 24678)
-- Name: favorieten favorieten_gebruiker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten
    ADD CONSTRAINT favorieten_gebruiker_id_fkey FOREIGN KEY (gebruiker_id) REFERENCES public.gebruikers(id) ON DELETE CASCADE;


-- Completed on 2025-05-21 15:41:33

--
-- PostgreSQL database dump complete
--

