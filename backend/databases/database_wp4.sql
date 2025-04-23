--
-- PostgreSQL databases dump
--

-- Dumped from databases version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-04-14 12:51:25 CEST

DROP TABLE IF EXISTS beoordelingen CASCADE;
DROP TABLE IF EXISTS bronnen CASCADE;
DROP TABLE IF EXISTS bronnen_tags CASCADE;
DROP TABLE IF EXISTS favorieten CASCADE;
DROP TABLE IF EXISTS geblokkeerde_emails CASCADE;
DROP TABLE IF EXISTS gebruikers CASCADE;
DROP TABLE IF EXISTS tags CASCADE;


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
-- TOC entry 222 (class 1259 OID 16515)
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
-- TOC entry 221 (class 1259 OID 16514)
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
-- TOC entry 3686 (class 0 OID 0)
-- Dependencies: 221
-- Name: beoordelingen_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.beoordelingen_id_seq OWNED BY public.beoordelingen.id;


--
-- TOC entry 220 (class 1259 OID 16500)
-- Name: bronnen; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bronnen (
    id integer NOT NULL,
    titel character varying(255) NOT NULL,
    beschrijving text,
    type character varying(50),
    url text NOT NULL,
    afbeelding_url text,
    gebruiker_id integer,
    aangemaakt_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.bronnen OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16499)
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
-- TOC entry 3687 (class 0 OID 0)
-- Dependencies: 219
-- Name: bronnen_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bronnen_id_seq OWNED BY public.bronnen.id;


--
-- TOC entry 228 (class 1259 OID 16561)
-- Name: bronnen_tags; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bronnen_tags (
    id integer NOT NULL,
    bron_id integer,
    tag_id integer
);


ALTER TABLE public.bronnen_tags OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16560)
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
-- TOC entry 3688 (class 0 OID 0)
-- Dependencies: 227
-- Name: bronnen_tags_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bronnen_tags_id_seq OWNED BY public.bronnen_tags.id;


--
-- TOC entry 224 (class 1259 OID 16534)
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
-- TOC entry 223 (class 1259 OID 16533)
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
-- TOC entry 3689 (class 0 OID 0)
-- Dependencies: 223
-- Name: favorieten_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.favorieten_id_seq OWNED BY public.favorieten.id;


--
-- TOC entry 230 (class 1259 OID 16578)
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
-- TOC entry 229 (class 1259 OID 16577)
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
-- TOC entry 3690 (class 0 OID 0)
-- Dependencies: 229
-- Name: geblokkeerde_emails_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.geblokkeerde_emails_id_seq OWNED BY public.geblokkeerde_emails.id;


--
-- TOC entry 218 (class 1259 OID 16486)
-- Name: gebruikers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.gebruikers (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    wachtwoord_hash text NOT NULL,
    displaynaam character varying(100),
    is_admin boolean DEFAULT false,
    aangemaakt_op timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT gebruikers_email_check CHECK (((email)::text ~~ '%@hr.nl'::text))
);


ALTER TABLE public.gebruikers OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 16485)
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
-- TOC entry 3691 (class 0 OID 0)
-- Dependencies: 217
-- Name: gebruikers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.gebruikers_id_seq OWNED BY public.gebruikers.id;


--
-- TOC entry 226 (class 1259 OID 16552)
-- Name: tags; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tags (
    id integer NOT NULL,
    naam character varying(100) NOT NULL
);


ALTER TABLE public.tags OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16551)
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
-- TOC entry 3692 (class 0 OID 0)
-- Dependencies: 225
-- Name: tags_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tags_id_seq OWNED BY public.tags.id;


--
-- TOC entry 3485 (class 2604 OID 16518)
-- Name: beoordelingen id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen ALTER COLUMN id SET DEFAULT nextval('public.beoordelingen_id_seq'::regclass);


--
-- TOC entry 3483 (class 2604 OID 16503)
-- Name: bronnen id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen ALTER COLUMN id SET DEFAULT nextval('public.bronnen_id_seq'::regclass);


--
-- TOC entry 3490 (class 2604 OID 16564)
-- Name: bronnen_tags id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags ALTER COLUMN id SET DEFAULT nextval('public.bronnen_tags_id_seq'::regclass);


--
-- TOC entry 3487 (class 2604 OID 16537)
-- Name: favorieten id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten ALTER COLUMN id SET DEFAULT nextval('public.favorieten_id_seq'::regclass);


--
-- TOC entry 3491 (class 2604 OID 16581)
-- Name: geblokkeerde_emails id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geblokkeerde_emails ALTER COLUMN id SET DEFAULT nextval('public.geblokkeerde_emails_id_seq'::regclass);


--
-- TOC entry 3480 (class 2604 OID 16489)
-- Name: gebruikers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gebruikers ALTER COLUMN id SET DEFAULT nextval('public.gebruikers_id_seq'::regclass);


--
-- TOC entry 3489 (class 2604 OID 16555)
-- Name: tags id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags ALTER COLUMN id SET DEFAULT nextval('public.tags_id_seq'::regclass);


--
-- TOC entry 3672 (class 0 OID 16515)
-- Dependencies: 222
-- Data for Name: beoordelingen; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.beoordelingen (id, gebruiker_id, bron_id, waarde, gegeven_op) FROM stdin;
\.


--
-- TOC entry 3670 (class 0 OID 16500)
-- Dependencies: 220
-- Data for Name: bronnen; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bronnen (id, titel, beschrijving, type, url, afbeelding_url, gebruiker_id, aangemaakt_op) FROM stdin;
\.


--
-- TOC entry 3678 (class 0 OID 16561)
-- Dependencies: 228
-- Data for Name: bronnen_tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bronnen_tags (id, bron_id, tag_id) FROM stdin;
\.


--
-- TOC entry 3674 (class 0 OID 16534)
-- Dependencies: 224
-- Data for Name: favorieten; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.favorieten (id, gebruiker_id, bron_id, toegevoegd_op) FROM stdin;
\.


--
-- TOC entry 3680 (class 0 OID 16578)
-- Dependencies: 230
-- Data for Name: geblokkeerde_emails; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.geblokkeerde_emails (id, email, reden, geblokkeerd_op) FROM stdin;
\.


--
-- TOC entry 3668 (class 0 OID 16486)
-- Dependencies: 218
-- Data for Name: gebruikers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.gebruikers (id, email, wachtwoord_hash, displaynaam, is_admin, aangemaakt_op) FROM stdin;
\.


--
-- TOC entry 3676 (class 0 OID 16552)
-- Dependencies: 226
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tags (id, naam) FROM stdin;
\.


--
-- TOC entry 3693 (class 0 OID 0)
-- Dependencies: 221
-- Name: beoordelingen_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.beoordelingen_id_seq', 1, false);


--
-- TOC entry 3694 (class 0 OID 0)
-- Dependencies: 219
-- Name: bronnen_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bronnen_id_seq', 1, false);


--
-- TOC entry 3695 (class 0 OID 0)
-- Dependencies: 227
-- Name: bronnen_tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bronnen_tags_id_seq', 1, false);


--
-- TOC entry 3696 (class 0 OID 0)
-- Dependencies: 223
-- Name: favorieten_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.favorieten_id_seq', 1, false);


--
-- TOC entry 3697 (class 0 OID 0)
-- Dependencies: 229
-- Name: geblokkeerde_emails_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.geblokkeerde_emails_id_seq', 1, false);


--
-- TOC entry 3698 (class 0 OID 0)
-- Dependencies: 217
-- Name: gebruikers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.gebruikers_id_seq', 1, false);


--
-- TOC entry 3699 (class 0 OID 0)
-- Dependencies: 225
-- Name: tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tags_id_seq', 1, false);


--
-- TOC entry 3502 (class 2606 OID 16522)
-- Name: beoordelingen beoordelingen_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen
    ADD CONSTRAINT beoordelingen_pkey PRIMARY KEY (id);


--
-- TOC entry 3500 (class 2606 OID 16508)
-- Name: bronnen bronnen_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen
    ADD CONSTRAINT bronnen_pkey PRIMARY KEY (id);


--
-- TOC entry 3510 (class 2606 OID 16566)
-- Name: bronnen_tags bronnen_tags_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags
    ADD CONSTRAINT bronnen_tags_pkey PRIMARY KEY (id);


--
-- TOC entry 3504 (class 2606 OID 16540)
-- Name: favorieten favorieten_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten
    ADD CONSTRAINT favorieten_pkey PRIMARY KEY (id);


--
-- TOC entry 3512 (class 2606 OID 16588)
-- Name: geblokkeerde_emails geblokkeerde_emails_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geblokkeerde_emails
    ADD CONSTRAINT geblokkeerde_emails_email_key UNIQUE (email);


--
-- TOC entry 3514 (class 2606 OID 16586)
-- Name: geblokkeerde_emails geblokkeerde_emails_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geblokkeerde_emails
    ADD CONSTRAINT geblokkeerde_emails_pkey PRIMARY KEY (id);


--
-- TOC entry 3496 (class 2606 OID 16498)
-- Name: gebruikers gebruikers_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gebruikers
    ADD CONSTRAINT gebruikers_email_key UNIQUE (email);


--
-- TOC entry 3498 (class 2606 OID 16496)
-- Name: gebruikers gebruikers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gebruikers
    ADD CONSTRAINT gebruikers_pkey PRIMARY KEY (id);


--
-- TOC entry 3506 (class 2606 OID 16559)
-- Name: tags tags_naam_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT tags_naam_key UNIQUE (naam);


--
-- TOC entry 3508 (class 2606 OID 16557)
-- Name: tags tags_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT tags_pkey PRIMARY KEY (id);


--
-- TOC entry 3516 (class 2606 OID 16528)
-- Name: beoordelingen beoordelingen_bron_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen
    ADD CONSTRAINT beoordelingen_bron_id_fkey FOREIGN KEY (bron_id) REFERENCES public.bronnen(id) ON DELETE CASCADE;


--
-- TOC entry 3517 (class 2606 OID 16523)
-- Name: beoordelingen beoordelingen_gebruiker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.beoordelingen
    ADD CONSTRAINT beoordelingen_gebruiker_id_fkey FOREIGN KEY (gebruiker_id) REFERENCES public.gebruikers(id) ON DELETE CASCADE;


--
-- TOC entry 3515 (class 2606 OID 16509)
-- Name: bronnen bronnen_gebruiker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen
    ADD CONSTRAINT bronnen_gebruiker_id_fkey FOREIGN KEY (gebruiker_id) REFERENCES public.gebruikers(id) ON DELETE CASCADE;


--
-- TOC entry 3520 (class 2606 OID 16567)
-- Name: bronnen_tags bronnen_tags_bron_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags
    ADD CONSTRAINT bronnen_tags_bron_id_fkey FOREIGN KEY (bron_id) REFERENCES public.bronnen(id) ON DELETE CASCADE;


--
-- TOC entry 3521 (class 2606 OID 16572)
-- Name: bronnen_tags bronnen_tags_tag_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bronnen_tags
    ADD CONSTRAINT bronnen_tags_tag_id_fkey FOREIGN KEY (tag_id) REFERENCES public.tags(id) ON DELETE CASCADE;


--
-- TOC entry 3518 (class 2606 OID 16546)
-- Name: favorieten favorieten_bron_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten
    ADD CONSTRAINT favorieten_bron_id_fkey FOREIGN KEY (bron_id) REFERENCES public.bronnen(id) ON DELETE CASCADE;


--
-- TOC entry 3519 (class 2606 OID 16541)
-- Name: favorieten favorieten_gebruiker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorieten
    ADD CONSTRAINT favorieten_gebruiker_id_fkey FOREIGN KEY (gebruiker_id) REFERENCES public.gebruikers(id) ON DELETE CASCADE;


-- Completed on 2025-04-14 12:51:26 CEST

--
-- PostgreSQL databases dump complete
--

