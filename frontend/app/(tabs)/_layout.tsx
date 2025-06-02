import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: "#d3104c",
      tabBarInactiveTintColor: "#444",
      tabBarStyle: {
        backgroundColor: "#fff",
        borderTopWidth: 0.5,
        borderTopColor: "#ccc",
        paddingVertical: 6,
        height: 100,
      },
      tabBarIcon: ({ color, size }) => {
        let iconName;

        switch (route.name) {
          case "SourcesScreen":
            iconName = "home-outline";
            break;
          case "Filter":
            iconName = "filter-outline"
            break;
          case "AddSource":
            iconName = "add-circle-outline";
            break;
          case "Favorites":
            iconName = "heart-outline";
            break;
          case "Profile":
            iconName = "person-circle-outline";
            break;
        }

        return <Ionicons name={iconName as any} size={size} color={color} />;
      },
    })}>
      <Tabs.Screen name="SourcesScreen" options={{ title: "Home" }} />
      <Tabs.Screen name="Filter" options={{ title: "Filter" }} />
      <Tabs.Screen name="AddSource" options={{ title: "Toevoegen" }} />
      <Tabs.Screen name="Favorites" options={{ title: "Favorieten" }} />
      <Tabs.Screen name="Profile" options={{ title: "Profiel" }} />
    </Tabs>
  );
}
