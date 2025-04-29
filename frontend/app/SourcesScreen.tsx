import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

interface Resource {
  id: string;
  user: string;
  time: string;
  title: string;
  description: string;
  tags: string[];
  likes: number;
  dislikes: number;
  userReaction: "like" | "dislike" | null;
}

export default function SourcesScreen() {
  const [resources, setResources] = useState<Resource[]>([
    {
      id: "1",
      user: "Sophie Dev",
      time: "3 min geleden",
      title: "Inleiding tot Python",
      description: "Een YouTube-video die basisprincipes van Python behandelt.",
      tags: ["python", "programmeren"],
      likes: 120,
      dislikes: 3,
      userReaction: null,
    },
    {
      id: "2",
      user: "Artur Code",
      time: "15 min geleden",
      title: "React Native Tutorial",
      description: "Uitlegvideo over het bouwen van apps met React Native.",
      tags: ["react", "mobile"],
      likes: 98,
      dislikes: 1,
      userReaction: null,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const allTags = Array.from(new Set(resources.flatMap(r => r.tags)));

  const toggleReaction = (id: string, type: "like" | "dislike") => {
    setResources((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        if (item.userReaction === type) {
          return { ...item, [type === "like" ? "likes" : "dislikes"]: item[type === "like" ? "likes" : "dislikes"] - 1, userReaction: null };
        } else {
          return {
            ...item,
            likes: item.likes + (type === "like" ? 1 : item.userReaction === "like" ? -1 : 0),
            dislikes: item.dislikes + (type === "dislike" ? 1 : item.userReaction === "dislike" ? -1 : 0),
            userReaction: type,
          };
        }
      })
    );
  };

  const filtered = resources.filter(r =>
    (r.title + r.description + r.tags.join(" "))
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  ).filter(r =>
    selectedTags.length === 0 || selectedTags.every(tag => r.tags.includes(tag))
  );

  return (
    <LinearGradient   colors={["#B41E4B", "#D3104C", "#F53C46"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 1 }}
                      style={styles.container}>
      <Text style={styles.title}>Bronnenoverzicht</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchBar}
          placeholder="Zoek op titel, beschrijving of tags..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <ScrollView horizontal style={styles.tagScroll}>
          {allTags.map(tag => (
            <TouchableOpacity
              key={tag}
              onPress={() =>
                setSelectedTags(selectedTags.includes(tag)
                  ? selectedTags.filter(t => t !== tag)
                  : [...selectedTags, tag])
              }
              style={[
                styles.tagButton,
                selectedTags.includes(tag) && styles.tagSelected,
              ]}
            >
              <Text style={styles.tagText}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView>
        {filtered.map(item => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.user}>{item.user}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <View style={styles.tagsContainer}>
              {item.tags.map(tag => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
            <View style={styles.footer}>
              <View style={styles.stats}>
                <TouchableOpacity onPress={() => toggleReaction(item.id, "like")} style={styles.iconButton}>
                  <Ionicons name={item.userReaction === "like" ? "thumbs-up" : "thumbs-up-outline"} size={20} color="green" />
                  <Text>{item.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => toggleReaction(item.id, "dislike")} style={styles.iconButton}>
                  <Ionicons name={item.userReaction === "dislike" ? "thumbs-down" : "thumbs-down-outline"} size={20} color="red" />
                  <Text>{item.dislikes}</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Ionicons name="heart-outline" size={20} color="crimson" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  searchRow: {
    gap: 10,
  },
  searchBar: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
  },
  tagScroll: {
    marginTop: 10,
    flexDirection: "row",
  },
  tagButton: {
    backgroundColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
  },
  tagSelected: {
    backgroundColor: "#b61b4a",
  },
  tagText: {
    fontSize: 13,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  user: {
    fontWeight: "bold",
  },
  time: {
    fontSize: 12,
    color: "#999",
  },
  postTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 10,
  },
  description: {
    marginTop: 6,
    color: "#444",
  },
  tagsContainer: {
    flexDirection: "row",
    marginTop: 10,
    flexWrap: "wrap",
  },
  tag: {
    backgroundColor: "#f1eaea",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    alignItems: "center",
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
});
