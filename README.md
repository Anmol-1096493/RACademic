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
8. Check your IPv4 address by typing "ipconfig" (for Windows) or "ipconfig getifaddr en0" (for MAC) in your terminal and write it down somewhere or copy it.
9. Add this IPv4 address to the .env file from the <b>frontend folder. </b>
   >Should look like this: EXPO_PUBLIC_API_URL=http://YOUR_IP_ADDRESS:8000/
10. Start up docker by typing in the terminal: 
    >docker-compose up --build
11. Install all packages:
    >cd frontend ; npm install
12. And then start up expo by typing in the terminal: 
    >npx expo start
13. Finally scan the QR-code with your phone to enjoy the Racademic app!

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
The app may <b> not </b> function properly on IOS or Expo web, if you do then you might encounter bugs. 


## Sources

### Expo Router

YouTube. (2023). *Expo router useLocalSearchParams.* [https://www.youtube.com/watch?v=Z20nUdAUGmM](https://www.youtube.com/watch?v=Z20nUdAUGmM)  

### React Native

YouTube. (2023). *React Native tutorial voor beginners.* [https://www.youtube.com/playlist?list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1](https://www.youtube.com/playlist?list=PLC3y8-rFHvwhiQJD1di4eRVN30WWCXkg1)  
YouTube. (2023). *React Native basics.* [https://www.youtube.com/watch?v=f8Z9JyB2EIE&t=132s](https://www.youtube.com/watch?v=f8Z9JyB2EIE&t=132s)  
React Native. (z.d.). *Components and APIs.* [https://reactnative.dev/docs/components-and-apis](https://reactnative.dev/docs/components-and-apis)  
Developer Mozilla. (z.d.). *Fetch API.* [https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)  
React Navigation. (z.d.). *useNavigation hook.* [https://reactnavigation.org/docs/use-navigation/](https://reactnavigation.org/docs/use-navigation/)  
React. (z.d.). *State: A component’s memory.* [https://react.dev/learn/state-a-components-memory](https://react.dev/learn/state-a-components-memory)  
React. (z.d.). *useState reference.* [https://react.dev/reference/react/useState](https://react.dev/reference/react/useState)  
React. (z.d.). *Synchronizing with effects.* [https://react.dev/learn/synchronizing-with-effects](https://react.dev/learn/synchronizing-with-effects)  
Developer Mozilla. (z.d.). *Array.prototype.filter().* [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)  
YouTube. (2023). *Searchbar in React Native.* [https://www.youtube.com/watch?v=Q4S9M9rJAxk](https://www.youtube.com/watch?v=Q4S9M9rJAxk)  
YouTube. (2023). *ReactState functional updates.* [https://legacy.reactjs.org/docs/hooks-reference.html#functional-updates](https://legacy.reactjs.org/docs/hooks-reference.html#functional-updates)  
Mailtrap. (2023). *React Native email validation.* [https://mailtrap.io/blog/react-native-email-validation/](https://mailtrap.io/blog/react-native-email-validation/)  
React Native. (z.d.). *Style.* [https://reactnative.dev/docs/style](https://reactnative.dev/docs/style)  
Expo. (z.d.). *Icons.* [https://icons.expo.fyi/Index](https://icons.expo.fyi/Index)  
Expo. (z.d.). *Icons guide.* [https://docs.expo.dev/guides/icons/](https://docs.expo.dev/guides/icons/)  
YouTube. (2023). *Gesture Handler playlist.* [https://www.youtube.com/playlist?list=PLjHsmVtnAr9QnQ8f5PD67ThU2VS7SenC_](https://www.youtube.com/playlist?list=PLjHsmVtnAr9QnQ8f5PD67ThU2VS7SenC_)  
Expo. (z.d.). *Gesture handling.* [https://docs.expo.dev/tutorial/gestures/](https://docs.expo.dev/tutorial/gestures/)  
React Native. (z.d.). *LayoutAnimation.* [https://reactnative.dev/docs/layoutanimation](https://reactnative.dev/docs/layoutanimation)  
npm. (z.d.). *@coffeebeanslabs/react-native-form-builder.* [https://www.npmjs.com/package/@coffeebeanslabs/react-native-form-builder](https://www.npmjs.com/package/@coffeebeanslabs/react-native-form-builder)  
React Native. (z.d.). *ScrollView.* [https://reactnative.dev/docs/scrollview](https://reactnative.dev/docs/scrollview)  
React Native Async Storage. (z.d.). *Usage.* [https://react-native-async-storage.github.io/async-storage/docs/usage/](https://react-native-async-storage.github.io/async-storage/docs/usage/)  
Axios. (z.d.). *Axios example.* [https://axios-http.com/docs/example](https://axios-http.com/docs/example)  
React Native. (z.d.). *KeyboardAvoidingView.* [https://reactnative.dev/docs/keyboardavoidingview](https://reactnative.dev/docs/keyboardavoidingview)  
Expo. (z.d.). *Keyboard handling.* [https://docs.expo.dev/guides/keyboard-handling/](https://docs.expo.dev/guides/keyboard-handling/)  
React. (z.d.). *Rendering lists.* [https://react.dev/learn/rendering-lists](https://react.dev/learn/rendering-lists)  
YouTube. (2023). *Picker component in React Native.* [https://www.youtube.com/watch?v=dSY6HJc7CXE](https://www.youtube.com/watch?v=dSY6HJc7CXE)  
YouTube. (2023). *Pop-up modal in React Native.* [https://www.youtube.com/watch?v=phj6Uxlvtyg](https://www.youtube.com/watch?v=phj6Uxlvtyg)  
Expo. (z.d.). *Image Picker.* [https://docs.expo.dev/versions/latest/sdk/imagepicker/](https://docs.expo.dev/versions/latest/sdk/imagepicker/)  
Medium. (2024). *Building custom tabs for registration and login (React Native).* [https://medium.com/@amolakapadi/build-custom-tabs-for-registration-and-login-react-native-46312fd5f69e](https://medium.com/@amolakapadi/build-custom-tabs-for-registration-and-login-react-native-46312fd5f69e)  
Expo. (z.d.). *FileSystem.* [https://docs.expo.dev/versions/latest/sdk/filesystem/](https://docs.expo.dev/versions/latest/sdk/filesystem/)  
Stack Overflow. (z.d.). *Convert image to base64 in Expo React Native.* [https://stackoverflow.com/questions/67780721/convert-image-to-base64-in-expo-react-nativeonly-in-the-frontend-payloadtoola](https://stackoverflow.com/questions/67780721/convert-image-to-base64-in-expo-react-nativeonly-in-the-frontend-payloadtoola)  
YouTube. (2023). *React Native modal tutorial.* [https://www.youtube.com/watch?v=cPgB8GkH_d4](https://www.youtube.com/watch?v=cPgB8GkH_d4)  
React Native. (z.d.). *Modal.* [https://reactnative.dev/docs/modal](https://reactnative.dev/docs/modal)  

### Flask and PostgreSQL

Dev.to. (2023). *Python CRUD REST API using Flask, SQLAlchemy, Postgres, Docker, Docker Compose.* [https://dev.to/francescoxx/python-crud-rest-api-using-flask-sqlalchemy-postgres-docker-docker-compose-3kh4](https://dev.to/francescoxx/python-crud-rest-api-using-flask-sqlalchemy-postgres-docker-docker-compose-3kh4)  
Medium. (2024). *Creating a RESTful API using Flask and PostgreSQL.* [https://medium.com/@sijomthomas05/creating-a-restful-api-using-flask-and-postgresql-27c04103d52b](https://medium.com/@sijomthomas05/creating-a-restful-api-using-flask-and-postgresql-27c04103d52b)  
TestDriven.io. (2023). *Flask contexts.* [https://testdriven.io/blog/flask-contexts/](https://testdriven.io/blog/flask-contexts/)  

### ChatGPT

ChatGPT. (2025). *Web bugfix.* [https://chatgpt.com/share/68090cf7-b554-8008-84b2-4622bf5dcfef](https://chatgpt.com/share/68090cf7-b554-8008-84b2-4622bf5dcfef)  
ChatGPT. (2025). *Debug + bugfix.* [https://chatgpt.com/share/6821d324-9410-8008-baa7-4949da5dcc4b](https://chatgpt.com/share/6821d324-9410-8008-baa7-4949da5dcc4b)  
ChatGPT. (2025). *Aspect ratio.* [https://chatgpt.com/share/683ee937-1928-8008-ba02-5192abe74b03](https://chatgpt.com/share/683ee937-1928-8008-ba02-5192abe74b03)  
ChatGPT. (2025). *Debug.* [https://chatgpt.com/share/684718f0-5f5c-8013-84d6-c9f098dfab48](https://chatgpt.com/share/684718f0-5f5c-8013-84d6-c9f098dfab48)  
ChatGPT. (2025). *Dropdown function FAQ.* [https://chatgpt.com/share/68471a04-0294-8013-8e79-71eaaaa201ee](https://chatgpt.com/share/68471a04-0294-8013-8e79-71eaaaa201ee)  
ChatGPT. (2025). *Help backend + explanation.* [https://chatgpt.com/share/68471eb6-ec18-8013-b906-1e62b6938bb0](https://chatgpt.com/share/68471eb6-ec18-8013-b906-1e62b6938bb0)  
ChatGPT. (2025). *Auto/drag refresh app.* [https://chatgpt.com/share/684c23e9-f6c4-8012-89c7-517b76ef9e51](https://chatgpt.com/share/684c23e9-f6c4-8012-89c7-517b76ef9e51)  
ChatGPT. (2025). *Algemene ondersteuning.* [https://chatgpt.com/](https://chatgpt.com/)  

### SQLAlchemy

Stack Overflow. (z.d.). *SQLAlchemy default datetime.* [https://stackoverflow.com/questions/13370317/sqlalchemy-default-datetime](https://stackoverflow.com/questions/13370317/sqlalchemy-default-datetime)  
CoderPad. (z.d.). *SQLAlchemy with PostgreSQL.* [https://coderpad.io/blog/development/sqlalchemy-with-postgresql/](https://coderpad.io/blog/development/sqlalchemy-with-postgresql/)  
YouTube. (2023). *SQLAlchemy one-to-many.* [https://www.youtube.com/watch?v=VVX7JIWx-ss](https://www.youtube.com/watch?v=VVX7JIWx-ss)  
YouTube. (2023). *SQLAlchemy lazy parameters.* [https://www.youtube.com/watch?v=g1oFlq7D_nQ](https://www.youtube.com/watch?v=g1oFlq7D_nQ)  

### API Requests with Axios

Medium. (2023). *Making API requests with Axios in React Native Expo CLI: GET and POST methods.* [https://medium.com/@muhammadhamzasalahuddin/making-api-requests-with-axios-in-react-native-expo-cli-get-and-post-methods-3d76e1c68762](https://medium.com/@muhammadhamzasalahuddin/making-api-requests-with-axios-in-react-native-expo-cli-get-and-post-methods-3d76e1c68762)  

### Axios Cookies

DhiWise. (2024). *Managing secure cookies via Axios interceptors.* [https://www.dhiwise.com/post/managing-secure-cookies-via-axios-interceptors](https://www.dhiwise.com/post/managing-secure-cookies-via-axios-interceptors)  
