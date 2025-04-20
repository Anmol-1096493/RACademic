import React from "react";
import { View, Text, ScrollView, StyleSheet,  } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function FavoritesScreen() {

    const favorites = [
  {
    id: "1",
    user: "Jan Test",
    time: "5 min ago",
    title: "How to Install Linux?",
    description: "A guide on how to install Linux on your computer.",
    tags: ["linux", "installation"],
    views: 150,
    likes: 45,
  },
  {
    id: "2",
    user: "Jule Test",
    time: "10 min ago",
    title: "What is React Native?",
    description: "An explanation of what React Native is.",
    tags: ["react", "native"],
    views: 200,
    likes: 60,
  },
];

      return (
    <View style={styles.container}>
    <Text style={styles.title}>Mijn Favoriete Bronnen</Text>>

        <ScrollView>
        {favorieten.map((item) => (
          <View key={item.id} style={styles.post}>
            <Text style={styles.postTitel}>{item.titel}</Text>
            <Text style={styles.postInfo}>Door: {item.gebruiker}</Text>
            <Text style={styles.postInfo}>Tijd: {item.tijd}</Text>
            <Text style={styles.postBeschrijving}>{item.beschrijving}</Text>
          </View>
        ))}
        </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "red",
    padding: 24,
  },

    titel: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  post: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },

    postTitel: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },

  postInfo: {
    fontSize: 14,
    color: "gray",
  },

  postBeschrijving: {
    marginTop: 10,
    fontSize: 14,
  },
});