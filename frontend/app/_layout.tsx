import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="Register" options={{ title: "Aanmelden" }} />
      <Stack.Screen name="Favorites" options={{ title: "Favorieten" }} />
      <Stack.Screen name="SourcesScreen" options={{ title: "Bronnenoverzicht" }} />
      <Stack.Screen name="AddSource" options={{ title: "Bron toevoegen" }} />
      <Stack.Screen name="[id]" options={{ title: "Bron detail" }} />
    </Stack>
  );
}
