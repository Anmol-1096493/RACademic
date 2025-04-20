import {Stack} from "expo-router";

export default function RootLayout() {
    return (
        <Stack screenOptions={{headerShown: true}}>
            <Stack.Screen name="index" options={{title: "Home"}}/>
            <Stack.Screen name="register" options={{title: "Aanmelden"}}/>
            <Stack.Screen name="favorites" options={{title: "Favorieten"}}/>
        </Stack>
    );
}
