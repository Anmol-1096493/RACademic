# wp4-2025-RACademic

The Racademic app is made by students for the students. With this app you can share your sources with other students!


## Computer specifications
 - Python version 3.12

## Installing the requirements to get started:
1. Download python, pycharm, node.js, Docker desktop if you haven't already
2. Start the Docker desktop up and login.
5. clone this repository.
6. Setup the virtual environment in Pycharm (see below for an instruction).
7. In the .env file from the <b> root directory</b> choose a username, password and databasename to you liking, but remember them, because you will use it later! 
   >Should look like this: <br>
POSTGRES_USER=testuser <br>
POSTGRES_PASSWORD=testpassword <br>
POSTGRES_DB=testdb
8. In the .env file change the database url from the <b>backend folder </b>, add the user, password and database name from before. 
   >Should look like this: DATABASE_URL=postgresql+psycopg2://testuser:testpassword@db:5432/testdb
9. Edit the docker-compose.yaml from the <b> root directory </b>:
   In Test, you should add you username and database name.
   >Should look like this: \
    test: [ "CMD-SHELL", "pg_isready -U testuser -d testdb" ]
8. Check your IPv4 address by typing "ipconfig" (for Windows) or "ipconfig getifaddr en0" (for MAC) in your terminal and write it down somewhere or copy it.
9. Add this IPv4 address to the .env file from the <b>frontend folder. </b>
   >Should look like this: EXPO_PUBLIC_API_URL=http://192.123.4.56:8000/
11. Download expo:
    > "npm install -g expo-cli" to download expo.
12. for webview download the webclient:
    > npx expo install react-native-web react-dom @expo/metro-runtime
11. Install all packages:
    > cd frontend ; npm install
10. Start up docker by typing in the terminal: 
    > docker-compose up --build
12. And then start up expo by typing in the terminal: 
    > npx expo start
13. Finally scan the QR-code with your phone to enjoy the Racademic app!

## How to set up a virtual environment in Pycharm:
1. In pycharm click on "File" and then "settings".
2. Select the project and then "python interpreter".
3. Click on "add interpreter" and then "add local interpreter".
4. Choose the name and location on where you wish to put the virtual environment and then click "ok".
5. Open the terminal in pycharm and check if "(venv)" is noted in front of your commandline of your local drive.
6. If not then type in the terminal "(path to your venv)\Scripts\activate".
7. To deactivate, you can type deactivate in the terminal.


## Test user login information:
We will provide a test username and password here for the teacher to check our application.
Beware! It is <b> case-sensitive! </b> :
> <b> Admin </b><br>
> <b> E-mail </b>: docent@hr.nl <br>
> <b> Password </b>: docent 

> <b> Non-admin </b> <br>
> <b> E-mail: </b> student@hr.nl <br>
> <b> Password: </b> student<br>


><b>Sidenotes: </b>
> The Racademic app is specifically made for Android. 
The app may <b> not </b> fully function properly on IOS or Expo web, if you do then you might encounter bugs.
> You can add pictures on Android, but since we didn't get to add it to the sources, it is just there.. :D It does save to the database.


## Sources
Abdullah, E. (2022, October 3). How to Interact with Databases using SQLAlchemy with PostgreSQL - CoderPad. https://coderpad.io/blog/development/sqlalchemy-with-postgresql/ \
Add gestures. (n.d.). Expo Documentation. https://docs.expo.dev/tutorial/gestures/ \
Array.prototype.filter()—JavaScript | MDN. (2025, May 23). https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
 \
ChatGPT - Auto-refresh favorieten ophalen. (n.d.). ChatGPT. https://chatgpt.com/share/684c23e9-f6c4-8012-89c7-517b76ef9e51 \
ChatGPT - Blokkeer-knop Web Probleem. (n.d.). ChatGPT. https://chatgpt.com/share/684c5c78-3f00-8008-9db2-04554ec257a8 \
ChatGPT - Gebruiker deblokkeren via email. (n.d.). ChatGPT. https://chatgpt.com/share/68471eb6-ec18-8013-b906-1e62b6938bb0 \
ChatGPT - Image Aspect Ratio Adjustment. (n.d.). ChatGPT. https://chatgpt.com/share/683ee937-1928-8008-ba02-5192abe74b03 \
ChatGPT - Register tijdelijk verwijderen debuggen. (n.d.). ChatGPT. https://chatgpt.com/share/6821d324-9410-8008-baa7-4949da5dcc4b \
ChatGPT - Toggle FAQ React Native. (n.d.). ChatGPT. https://chatgpt.com/share/68471a04-0294-8013-8e79-71eaaaa201ee \
ChatGPT - Web input focus bug. (n.d.). ChatGPT. https://chatgpt.com/share/68090cf7-b554-8008-84b2-4622bf5dcfef \
Codevolution (Director). (2023, July 24). React Native Tutorial—14—Modal [Video recording]. https://www.youtube.com/watch?v=cPgB8GkH_d4 \
@coffeebeanslabs/react-native-form-builder. (2023, March 17). Npm. https://www.npmjs.com/package/@coffeebeanslabs/react-native-form-builder \
Core Components and APIs · React Native. (2025, April 14). https://reactnative.dev/docs/components-and-apis
 \
Cosden Solutions (Director). (2023, November 28). Learn Expo Router—Complete Tutorial [Video recording]. https://www.youtube.com/watch?v=Z20nUdAUGmM
 \
Easy Learning (Director). (2021, November 8). 131—The Picker Component in React Native [Video recording]. https://www.youtube.com/watch?v=dSY6HJc7CXE \
Expo Vector Icons. (2024, December 18). Expo Documentation. https://docs.expo.dev/guides/icons/
 \
@expo/vector-icons@14.0.4. (n.d.). https://icons.expo.fyi/Index
 \
FileSystem. (n.d.). Expo Documentation. https://docs.expo.dev/versions/latest/sdk/filesystem/
 \
Hebda, A. (2025, February). React Native Email Validation: Guide & Code Snippets [2025]. https://mailtrap.io/blog/react-native-email-validation/
 \
Hooks API Reference – React. (n.d.). https://legacy.reactjs.org/docs/hooks-reference.html
 \
ImagePicker. (n.d.). Expo Documentation. https://docs.expo.dev/versions/latest/sdk/imagepicker/
 \
kapadi, A. (2024, April 12). Build Custom Tabs for registration and login react native. Medium. https://medium.com/@amolakapadi/build-custom-tabs-for-registration-and-login-react-native-46312fd5f69e \
Kennedy, P. (n.d.). Understanding the Application and Request Contexts in Flask. https://testdriven.io/blog/flask-contexts/
 \
Keyboard handling. (2025, June 6). Expo Documentation. https://docs.expo.dev/guides/keyboard-handling/
 \
KeyboardAvoidingView · React Native. (2025, April 14). https://reactnative.dev/docs/keyboardavoidingview
 \
LayoutAnimation · React Native. (2025, April 14). https://reactnative.dev/docs/layoutanimation
 \
Managing Cookie with Axios. (n.d.). https://www.dhiwise.com/post/managing-secure-cookies-via-axios-interceptors
 \
Minimal Example | Axios Docs. (n.d.). https://axios-http.com/docs/example
 \
Modal · React Native. (2025, April 14). https://reactnative.dev/docs/modal
 \
Muhammad. (2023, October 29). Making API Requests with Axios in React Native Expo CLI: GET and POST Methods. Medium. https://medium.com/@muhammadhamzasalahuddin/making-api-requests-with-axios-in-react-native-expo-cli-get-and-post-methods-3d76e1c68762 \
Pradip Debnath (Director). (2023, April 12). How to Create Search Filter in React Native | Search in FlatList [Video recording]. https://www.youtube.com/watch?v=Q4S9M9rJAxk \
Pretty Printed (Director). (2017, October 20). Understanding the Lazy Parameter in Flask-SQLAlchemy Relationships [Video recording]. https://www.youtube.com/watch?v=g1oFlq7D_nQ
 \
Pretty Printed (Director). (2022, January 3). Creating One-To-Many Relationships in Flask-SQLAlchemy [Video recording]. https://www.youtube.com/watch?v=VVX7JIWx-ss
 \
Python CRUD Rest API using Flask, SQLAlchemy, Postgres, Docker, Docker Compose. (2024, October 8). DEV Community. https://dev.to/francescoxx/python-crud-rest-api-using-flask-sqlalchemy-postgres-docker-docker-compose-3kh4
 \
Rendering Lists – React. (n.d.). https://react.dev/learn/rendering-lists \
ScrollView · React Native. (2025, April 14). https://reactnative.dev/docs/scrollview
 \
Silva, V. (2021, September 26). Answer to “SQLAlchemy default DateTime” [Online post]. Stack Overflow. https://stackoverflow.com/a/69338513
 \
State: A Component’s Memory – React. (n.d.). https://react.dev/learn/state-a-components-memory
 \
Style · React Native. (n.d.). https://reactnative.dev/docs/style
 \
Synchronizing with Effects – React. (n.d.). https://react.dev/learn/synchronizing-with-effects
 \
THE WEB DESIGNER (Director). (2024, April 5). Creating a pop-up modal in React Native | React Native Modal Component Tutorial [Video recording]. https://www.youtube.com/watch?v=phj6Uxlvtyg
 \
Thomas, S. M. (2024, October 25). Creating a RESTful API Using Flask and PostgreSQL. Medium. https://medium.com/@sijomthomas05/creating-a-restful-api-using-flask-and-postgresql-27c04103d52b
 \
Usage | Async Storage. (n.d.). https://react-native-async-storage.github.io/async-storage/docs/usage/
 \
useNavigation | React Navigation. (n.d.). https://reactnavigation.org/docs/use-navigation/
 \
user5869984. (2021, June 1). Answer to “convert image to base64 in expo react-native" Stack Overflow. https://stackoverflow.com/a/67784204
 \
useState – React. (n.d.). https://react.dev/reference/react/useState
 \
Using the Fetch API - Web APIs | MDN. (2025, June 3). https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
 \
