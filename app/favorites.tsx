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

        <ScrollView style={{ marginTop: 10 }}>
      {favorites.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>

          <Text style={styles.postTitle}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>

           <View style={styles.tagsContainer}>
            {item.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.footer}>
            <View style={styles.stats}>
              <Ionicons name="eye-outline" size={16} />
              <Text style={styles.statText}>{item.views}</Text>
              <Ionicons name="heart-outline" size={16} style={{ marginLeft: 10 }} />
              <Text style={styles.statText}>{item.likes}</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="heart" size={20} color="crimson" />
            </TouchableOpacity>
          </View>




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