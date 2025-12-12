# 🎓 RACademic — Werkplekopdracht Hogeschool Rotterdam

![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)
![Flask](https://img.shields.io/badge/Backend-Flask-red?logo=flask)
![Database](https://img.shields.io/badge/Database-PostgreSQL-lightgrey?logo=postgresql)
![React Native](https://img.shields.io/badge/Frontend-React%20Native-blue?logo=react)
![Expo](https://img.shields.io/badge/Expo-Framework-black?logo=expo)
![TailwindCSS](https://img.shields.io/badge/Styling-NativeWind%20(TailwindCSS)-38b2ac?logo=tailwindcss)
![Docker](https://img.shields.io/badge/Container-Docker-blue?logo=docker)
![Platform](https://img.shields.io/badge/Platform-Android-green?logo=android)
![Status](https://img.shields.io/badge/Status-Completed-success)

---

## Team
**RACademic** is ontwikkeld als teamproject binnen *Werkplaats 4 (Software Development)* aan de **Hogeschool Rotterdam**.  
Teamleden:
- 👨‍💻 **Anmol Haribhajan**
- 👩‍💻 **Louisa Hu**
- 👩‍💻 **Ihssane El Bahraoui**
- 👨‍💻 **Artur Margarjan**

---

## Projectomschrijving

De **RACademic App** is gemaakt *door studenten, voor studenten* 
Met deze app kunnen studenten op een toegankelijke manier **studiebronnen delen**, zoeken en opslaan.  
De applicatie stimuleert kennisdeling en community building binnen de Hogeschool Rotterdam.

De app bestaat uit een **React Native frontend** (Expo + NativeWind) en een **FastAPI/Flask backend**, gekoppeld via een **REST API** en **Docker containers** voor een moderne, schaalbare setup.

### Doel van het project
Het doel van RACademic is om:
- Studenten eenvoudig **studiebronnen te laten delen**, beoordelen en bewaren.  
- Een **mobile-first** ervaring te bieden die werkt op Android-toestellen.  
- Een stabiele backend te leveren voor authenticatie, bronbeheer en gebruikersinteractie.  

### Belangrijkste functionaliteiten
- 🔐 **Authenticatie (JWT)**
- 📚 **Bronnen uploaden** (incl. afbeelding opslaan)
- 👍👎 **Likes / dislikes**
- ⭐ **Favorieten**
- 🔍 **Zoekfunctie & filteren**
- 🗂️ **Docentenportaal** (admin)
- 📦 **Docker-compose setup voor backend + DB + frontend**

### Gebruikte technologieën
| Onderdeel | Technologie |
|----------|-------------|
| **Frontend** | React Native, Expo Router, NativeWind (TailwindCSS), Axios |
| **Backend** | FastAPI (primair), Flask (optie), SQLAlchemy, JWT Auth |
| **Database** | PostgreSQL |
| **DevOps** | Docker & Docker Compose |
| **Platform** | Android |
| **Tools** | PyCharm, Node.js, Expo CLI |

---
# Project Setup
## Computer specifications

Python version 3.12

## Installatie-instructies (om de app te draaien)

1. Installeer Python, PyCharm, Node.js, Docker Desktop
2. Start Docker Desktop en log in
3. Clone de repository
4. Stel je virtual environment in (zie verderop)
5. Check je IPv4-adres:
> Windows → ipconfig
> Mac → ipconfig getifaddr en0
6. Voeg toe aan frontend/.env:
> EXPO_PUBLIC_API_URL=http://JOUW-IP-ADRES:8000/
7. Start Docker:
> docker compose up --build
8. Start Expo frontend:
> cd frontend
> npm install
> npx expo start
9. Scan de QR-code met je Android-telefoon

## Virtuele omgeving maken in PyCharm
1. File → Settings → Python Interpreter
2. Add Interpreter → Local Interpreter
3. Kies locatie → OK
4. Terminal check (venv)
5. Anders activeren:
> (path)\Scripts\activate
6. Deactiveren: deactivate

# Testgebruikers (docenten & studenten)

⚠️ Gegevens zijn hoofdlettergevoelig!

> <b> Admin (Docent) </b><br>
> <b> E-mail </b> : docent@hr.nl <br>
> <b> Wachtwoord </b> : docent <br>

> <b> Student (Non-admin) </b><br>
> <b> E-mail </b> : student@hr.nl <br>
> <b> Wachtwoord </b> : student <br>

# Sidenotes
- De app is geoptimaliseerd voor Android (Expo Go).
- iOS en Expo Web kunnen bugs bevatten.
- Afbeeldingen worden opgeslagen in de database, maar niet overal nog weergegeven.
- Alerts werken alleen op Android.
- Darkmode is gedeeltelijk geïmplementeerd.

## 📚 Sources & References

**A**  
- Abdullah, E. (2022, October 3). *How to Interact with Databases using SQLAlchemy with PostgreSQL*. CoderPad. https://coderpad.io/blog/development/sqlalchemy-with-postgresql/  
- Add gestures. (n.d.). *Expo Documentation*. https://docs.expo.dev/tutorial/gestures/  
- Array.prototype.filter() — JavaScript | MDN. (2025, May 23). https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter  

**C**  
- ChatGPT – Auto-refresh favorieten ophalen. (n.d.). https://chatgpt.com/share/684c23e9-f6c4-8012-89c7-517b76ef9e51  
- ChatGPT – Blokkeer-knop Web Probleem. (n.d.). https://chatgpt.com/share/684c5c78-3f00-8008-9db2-04554ec257a8  
- ChatGPT – Gebruiker deblokkeren via email. (n.d.). https://chatgpt.com/share/68471eb6-ec18-8013-b906-1e62b6938bb0  
- ChatGPT – Image Aspect Ratio Adjustment. (n.d.). https://chatgpt.com/share/683ee937-1928-8008-ba02-5192abe74b03  
- ChatGPT – Register tijdelijk verwijderen debuggen. (n.d.). https://chatgpt.com/share/6821d324-9410-8008-baa7-4949da5dcc4b  
- ChatGPT – Toggle FAQ React Native. (n.d.). https://chatgpt.com/share/68471a04-0294-8013-8e79-71eaaaa201ee  
- ChatGPT – Web input focus bug. (n.d.). https://chatgpt.com/share/68090cf7-b554-8008-84b2-4622bf5dcfef  
- Codevolution (Director). (2023, July 24). *React Native Tutorial — Modal* [Video]. https://www.youtube.com/watch?v=cPgB8GkH_d4  
- @coffeebeanslabs/react-native-form-builder. (2023, March 17). NPM. https://www.npmjs.com/package/@coffeebeanslabs/react-native-form-builder  
- Core Components and APIs · React Native. (2025, April 14). https://reactnative.dev/docs/components-and-apis  
- Cosden Solutions (Director). (2023, November 28). *Learn Expo Router — Complete Tutorial* [Video]. https://www.youtube.com/watch?v=Z20nUdAUGmM  

**E**  
- Easy Learning (Director). (2021, November 8). *The Picker Component in React Native* [Video]. https://www.youtube.com/watch?v=dSY6HJc7CXE  
- Expo Vector Icons. (2024, December 18). *Expo Documentation*. https://docs.expo.dev/guides/icons/  
- @expo/vector-icons@14.0.4. (n.d.). https://icons.expo.fyi/Index  

**F**  
- FileSystem. (n.d.). *Expo Documentation*. https://docs.expo.dev/versions/latest/sdk/filesystem/  

**H**  
- Hebda, A. (2025, February). *React Native Email Validation: Guide & Code Snippets*. Mailtrap. https://mailtrap.io/blog/react-native-email-validation/  
- Hooks API Reference – React. (n.d.). https://legacy.reactjs.org/docs/hooks-reference.html  

**I**  
- ImagePicker. (n.d.). *Expo Documentation*. https://docs.expo.dev/versions/latest/sdk/imagepicker/  

**K**  
- Kapadi, A. (2024, April 12). *Build Custom Tabs for Registration and Login in React Native*. Medium. https://medium.com/@amolakapadi/build-custom-tabs-for-registration-and-login-react-native-46312fd5f69e  
- Kennedy, P. (n.d.). *Understanding the Application and Request Contexts in Flask*. https://testdriven.io/blog/flask-contexts/  
- Keyboard handling. (2025, June 6). *Expo Documentation*. https://docs.expo.dev/guides/keyboard-handling/  
- KeyboardAvoidingView · React Native. (2025, April 14). https://reactnative.dev/docs/keyboardavoidingview  

**L**  
- LayoutAnimation · React Native. (2025, April 14). https://reactnative.dev/docs/layoutanimation/  

**M**  
- Managing Cookie with Axios. (n.d.). https://www.dhiwise.com/post/managing-secure-cookies-via-axios-interceptors  
- Minimal Example | Axios Docs. (n.d.). https://axios-http.com/docs/example  
- Modal · React Native. (2025, April 14). https://reactnative.dev/docs/modal  
- Muhammad. (2023, October 29). *Making API Requests with Axios in React Native Expo CLI: GET and POST Methods*. Medium. https://medium.com/@muhammadhamzasalahuddin/making-api-requests-with-axios-in-react-native-expo-cli-get-and-post-methods-3d76e1c68762  

**P**  
- Pradip Debnath (Director). (2023, April 12). *How to Create Search Filter in React Native | FlatList* [Video]. https://www.youtube.com/watch?v=Q4S9M9rJAxk  
- Pretty Printed (Director). (2017, October 20). *Understanding the Lazy Parameter in Flask-SQLAlchemy Relationships* [Video]. https://www.youtube.com/watch?v=g1oFlq7D_nQ  
- Pretty Printed (Director). (2022, January 3). *Creating One-To-Many Relationships in Flask-SQLAlchemy* [Video]. https://www.youtube.com/watch?v=VVX7JIWx-ss  
- Python CRUD Rest API using Flask, SQLAlchemy, Postgres, Docker, Docker Compose. (2024, October 8). DEV Community. https://dev.to/francescoxx/python-crud-rest-api-using-flask-sqlalchemy-postgres-docker-docker-compose-3kh4  

**R**  
- Rendering Lists – React. (n.d.). https://react.dev/learn/rendering-lists  

**S**  
- ScrollView · React Native. (2025, April 14). https://reactnative.dev/docs/scrollview  
- Silva, V. (2021, September 26). *Answer to “SQLAlchemy default DateTime”*. Stack Overflow. https://stackoverflow.com/a/69338513  
- State: A Component’s Memory – React. (n.d.). https://react.dev/learn/state-a-components-memory  
- Style · React Native. (n.d.). https://reactnative.dev/docs/style  
- Synchronizing with Effects – React. (n.d.). https://react.dev/learn/synchronizing-with-effects  

**T**  
- THE WEB DESIGNER (Director). (2024, April 5). *Creating a pop-up modal in React Native | Modal Tutorial* [Video]. https://www.youtube.com/watch?v=phj6Uxlvtyg  
- Thomas, S. M. (2024, October 25). *Creating a RESTful API Using Flask and PostgreSQL*. Medium. https://medium.com/@sijomthomas05/creating-a-restful-api-using-flask-and-postgresql-27c04103d52b  

**U**  
- Usage | Async Storage. (n.d.). https://react-native-async-storage.github.io/async-storage/docs/usage/  
- useNavigation | React Navigation. (n.d.). https://reactnavigation.org/docs/use-navigation/  
- user5869984. (2021, June 1). *Answer to “convert image to base64 in expo react-native”*. Stack Overflow. https://stackoverflow.com/a/67784204  
- useState – React. (n.d.). https://react.dev/reference/react/useState  
- Using the Fetch API — Web APIs | MDN. (2025, June 3). https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

 2025 – RAcademic | Werkplaats 4 — Hogeschool Rotterdam  
Developed by **Anmol Haribhajan, Louisa Hu, Ihssane El Bahraoui & Artur Margarjan**

   
