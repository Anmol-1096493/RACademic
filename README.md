# wp4-2025-RACademic

The Racademic app is made by students for the students. With this app you can share your sources with other students!


## Computer specifications
 - Python version 3.12
 - PostgreSQL 

### How to set up a virtual environment in Pycharm:
1. In pycharm click on "File" and then "settings".
2. Select the project and then "python interpreter".
3. Click on "add interpreter" and then "add local interpreter".
4. Choose the name and location on where you wish to put the virtual environment and then click "ok".
5. Open the terminal in pycharm and check if "(venv)" is noted in front of your commandline of your local drive.
6. If not then type in the terminal "(path to your venv)\Scripts\activate".
7. To deactivate, you can type deactivate in the terminal.

### Installing the requirements to get started:
1. Download PostgreSQL (link: https://www.postgresql.org/download/)
2. Setup a user and database. <br>
Remember or note down your user, password and database name, because you need this later.
3. Download Docker Desktop and if you already have it, then start the Docker desktop up and login.
4. clone this repository.
5. Setup the virtual environment in Pycharm
6. In the .env file change the database url from the <b>backend folder </b>, add the user, password and database name from postgreSQL. 
   >Should look like this: DATABASE_URL=postgresql+psycopg2://USERNAME:PASSWORD@db:5432/DATABASENAME
7. Edit the docker-compose.yaml from the <b> root directory </b>:
   In Test, you should add you username and database name.
   >Should look like this: \
    test: [ "CMD-SHELL", "pg_isready -U USERNAME -d DATABASE_NAME" ]
8. Do the same for the .env file from the <b> root directory</b> 
   >Should look like this: <br>
POSTGRES_USER=USERNAME <br>
POSTGRES_PASSWORD=PASSWORD <br>
POSTGRES_DB=DATABASENAME
8. Check your IPv4 address by typing "ipconfig" in your terminal and write it down somewhere or copy it.
9. Add this IPv4 address to the .env file from the <b>frontend folder. </b>
   >Should look like this: EXPO_PUBLIC_API_URL=http://YOUR_IP_ADDRESS:8000/
11. Start up docker by typing in the terminal: 
    >docker-compose up --build
11. Start up expo by typing in the terminal: 
    >cd frontend ; npx expo start
12. Scan the QR-code with your phone to enjoy the Racademic app!

### Open the mobile app:
In this case we will provide a test username and password here for the teacher to check our application.
Beware! It is <b> case-sensitive! </b> :
> <b> Admin </b><br>
> <b> E-mail </b>: docent@hr.nl <br>
> <b> Password </b>: docent 

> <b> Non-admin </b> <br>
> <b> E-mail: </b> student@hr.nl <br>
> <b> Password: </b> student<br>


><b>Sidenotes: </b>
> The Racademic app is specifically made for Android. 
The app will <b> not </b> function properly on IOS or Expo web, if you do then you might encounter bugs. 


# Sources
- Expo router, useLocalSearchParams: https://www.youtube.com/watch?v=Z20nUdAUGmM
<br><br>
- <b>React Native:</b>
  - tutorial beginners: https://www.youtube.com/playlist?list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1 en https://www.youtube.com/watch?v=f8Z9JyB2EIE&t=132s
  - Components and API's: https://reactnative.dev/docs/components-and-apis
  - fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
  - navigation: https://reactnavigation.org/docs/use-navigation/
  - useState: https://react.dev/learn/state-a-components-memory en https://react.dev/reference/react/useState
  - useEffect: https://react.dev/learn/synchronizing-with-effects
  - Filter: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  - Searchbar: https://www.youtube.com/watch?v=Q4S9M9rJAxk
  - ReactState Update: https://legacy.reactjs.org/docs/hooks-reference.html#functional-updates
  - E-mail validation: https://mailtrap.io/blog/react-native-email-validation/
  - styling: https://reactnative.dev/docs/style
  - icons: https://icons.expo.fyi/Index en https://docs.expo.dev/guides/icons/
  - gesture handler: https://www.youtube.com/playlist?list=PLjHsmVtnAr9QnQ8f5PD67ThU2VS7SenC_ en https://docs.expo.dev/tutorial/gestures/
  - layout animation: https://reactnative.dev/docs/layoutanimation
  - form examples: https://www.npmjs.com/package/@coffeebeanslabs/react-native-form-builder
  - scrollview: https://reactnative.dev/docs/scrollview
  - async storage: https://react-native-async-storage.github.io/async-storage/docs/usage/
  - axios: https://axios-http.com/docs/example
  - keyboard avoiding view: https://reactnative.dev/docs/keyboardavoidingview
  - keyboard handling: https://docs.expo.dev/guides/keyboard-handling/
  - lists and keys: https://react.dev/learn/rendering-lists
  - picker: https://www.youtube.com/watch?v=dSY6HJc7CXE
  - pop-up modal: https://www.youtube.com/watch?v=phj6Uxlvtyg
  - image picker: https://docs.expo.dev/versions/latest/sdk/imagepicker/
  - Custom tabs: https://medium.com/@amolakapadi/build-custom-tabs-for-registration-and-login-react-native-46312fd5f69e
  - Filesystem + base64: https://docs.expo.dev/versions/latest/sdk/filesystem/ en https://stackoverflow.com/questions/67780721/convert-image-to-base64-in-expo-react-nativeonly-in-the-frontend-payloadtoola
  - React Native Modal: https://www.youtube.com/watch?v=cPgB8GkH_d4 en https://reactnative.dev/docs/modal 
<br><br>
- <b>Flask and PostgreSQL:</b>
  - https://dev.to/francescoxx/python-crud-rest-api-using-flask-sqlalchemy-postgres-docker-docker-compose-3kh4
  - https://medium.com/@sijomthomas05/creating-a-restful-api-using-flask-and-postgresql-27c04103d52b
  - Flask contexts: https://testdriven.io/blog/flask-contexts/
  <br><br>
- <b>ChatGPT: </b>
  - https://chatgpt.com/share/68090cf7-b554-8008-84b2-4622bf5dcfef (web bugfix)
  - https://chatgpt.com/share/6821d324-9410-8008-baa7-4949da5dcc4b (debug + bugfix)
  - https://chatgpt.com/share/683ee937-1928-8008-ba02-5192abe74b03 (aspect ratio)
  - https://chatgpt.com/share/684718f0-5f5c-8013-84d6-c9f098dfab48 (debug)
  - https://chatgpt.com/share/68471a04-0294-8013-8e79-71eaaaa201ee (dropdown function FAQ)
  - https://chatgpt.com/share/68471eb6-ec18-8013-b906-1e62b6938bb0 (help backend + explanation)
  - https://chatgpt.com/
  <br><br>
- <b>SQLAlchemy </b>
    - default datetime:</b> https://stackoverflow.com/questions/13370317/sqlalchemy-default-datetime
    - SQLAlchemy and databases: https://coderpad.io/blog/development/sqlalchemy-with-postgresql/
    - SQLAlchemy one-to-many: https://www.youtube.com/watch?v=VVX7JIWx-ss
    - SQLAlchemy and lazy parameters: https://www.youtube.com/watch?v=g1oFlq7D_nQ
- API requests with Axios: https://medium.com/@muhammadhamzasalahuddin/making-api-requests-with-axios-in-react-native-expo-cli-get-and-post-methods-3d76e1c68762
- Axios cookies: https://www.dhiwise.com/post/managing-secure-cookies-via-axios-interceptors
