import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Aanmelden" }} />
      <Stack.Screen name="Register" options={{ title: "Registreren" }} />
    </Stack>
  );
}