import React, { useEffect, useState, useCallback } from "react";
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import GradientHeart from '../../components/GradientHeart';
import { useRouter } from "expo-router";
import { BASE_URL } from "@/src/constants";
import FilterModal from "../Filter";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

interface Resource {
  id: string;
  user_id: number;
  user: string;
  time: string;
  title: string;
  description: string;
  tags: string[];
  likes: number;
  dislikes: number;
  userReaction: "like" | "dislike" | null;
  isFavorite: boolean;
}

export default function SourcesScreen() {
  const router = useRouter();
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [gebruiker_id, setGebruiker_id] = useState<number | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Gebruiker ID ophalen
  useEffect(() => {
    (async () => {
      try {
        let temp_userId;
        if (Platform.OS === 'web') {
          temp_userId = localStorage.getItem("userId");
        } else {
          temp_userId = await AsyncStorage.getItem("userId");
        }
        if (temp_userId) {
          setGebruiker_id(parseInt(temp_userId));
          console.log("Gebruiker ID geladen:", temp_userId);
        } else {
          console.error("Geen gebruikerId gevonden in storage");
        }
      } catch (err) {
        console.error("Fout bij ophalen gebruikerId:", err);
      }
    })();
  }, []);

  // Favorites ophalen
  const fetchFavorites = async () => {
    try {
      let token;
      if (Platform.OS === 'web') {
        token = localStorage.getItem("accessToken");
      } else {
        token = await AsyncStorage.getItem("accessToken");
      }

      const response = await fetch(`${BASE_URL}/favorites`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.error("Fout bij ophalen favorieten:", response.status);
        return;
      }

      const data = await response.json();
      const favIds = data.map((item: any) => item.id.toString());
      setFavoriteIds(favIds);

      console.log("Favoriete IDs geladen:", favIds);
    } catch (err) {
      console.error("Fout bij ophalen favorieten:", err);
    }
  };

  // Sources ophalen
  const fetchSources = async () => {
    try {
      let token;
      if (Platform.OS === 'web') {
        token = localStorage.getItem("accessToken");
      } else {
        token = await AsyncStorage.getItem("accessToken");
      }

      const response = await fetch(`${BASE_URL}/sources`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.error("Fout bij ophalen bronnen:", response.status);
        return;
      }

      const data = await response.json();

      const mapped = data.map((item: any) => ({
        id: item.id.toString(),
        user: item.user,
        user_id: item.user_id,
        time: item.time,
        title: item.title,
        description: item.description,
        tags: item.tags || [],
        likes: item.likes ?? 0,
        dislikes: item.dislikes ?? 0,
        userReaction: item.userReaction ?? null,
        isFavorite: favoriteIds.includes(item.id.toString()),
      }));

      setResources(mapped);
    } catch (err) {
      console.error("Fout bij ophalen bronnen:", err);
    }
  };

  // Initieel laden
  useEffect(() => {
    const init = async () => {
      if (gebruiker_id !== null) {
        await fetchFavorites();
      }
    };

    init();
  }, [gebruiker_id]);

  // Refresh sources na het ophalen van favorites
  useEffect(() => {
    if (gebruiker_id !== null) {
      fetchSources();
    }
  }, [favoriteIds, gebruiker_id]);

  // Pull-to-refresh functie
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchFavorites();
    await fetchSources();
    setRefreshing(false);
  }, [gebruiker_id]);

  // AUTO REFRESH elke 10 sec
  useEffect(() => {
    if (gebruiker_id === null) return;

    const interval = setInterval(() => {
      console.log("🔄 Auto-refresh favorites...");
      fetchFavorites();
    }, 10000); // elke 10 seconden

    return () => clearInterval(interval);
  }, [gebruiker_id]);

  // Favorite toevoegen
  const toggleFavorite = async (resourceId: string) => {
    if (gebruiker_id === null) {
      console.error("⚠️ Kan geen favoriet toevoegen zonder gebruiker_id");
      return;
    }

    const resource = resources.find(r => r.id === resourceId);
    if (!resource || resource.isFavorite) return;

    try {
      const token = Platform.OS === 'web'
        ? localStorage.getItem("accessToken")
        : await AsyncStorage.getItem("accessToken");

      const response = await fetch(`${BASE_URL}/favorites/${gebruiker_id}/${resourceId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Serverfout bij toevoegen favoriet:", errorData.message);
        return;
      }

      // Refresh favorites zodat het hartje live update
      await fetchFavorites();
    } catch (err) {
      console.error("Netwerkfout bij toevoegen favoriet:", err);
    }
  };

  const filtered = resources
    .filter(r =>
      (r.title + r.description + r.tags.join(" "))
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    )
    .filter(r =>
      selectedTags.length === 0 ||
      selectedTags.every(tag => r.tags.includes(tag))
    );

  const allTags = Array.from(new Set(resources.flatMap(r => r.tags)));

  return (
    <LinearGradient colors={["#B41E4B", "#D3104C", "#F53C46"]} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.container}>
      <Text style={styles.title}>Bronnenoverzicht</Text>
      <View style={styles.searchRow}>
        <TextInput
          style={[styles.searchBar, { flex: 1 }]}
          placeholder="Zoek op titel, beschrijving of tags..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="filter" size={20} color="#333" />
        </TouchableOpacity>
      </View>

      {selectedTags.length > 0 && (
      <View style={styles.selectedTagsContainer}>
        {selectedTags.map(tag => (
          <TouchableOpacity
            key={tag}
            onPress={() => setSelectedTags(prev => prev.filter(t => t !== tag))}
            style={styles.selectedTag}
          >
            <Text style={styles.selectedTagText}>{tag} ✕</Text>
          </TouchableOpacity>
        ))}
      </View>
      )}

      <FilterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onApply={(tags) => {
          setSelectedTags(tags);
          setModalVisible(false);
        }}
      />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filtered.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/SourceDetails",
                params: {
                  id: item.id,
                  title: item.title,
                  description: item.description,
                  user: item.user,
                  userId: item.user_id,
                  time: item.time,
                  tags: item.tags,
                  likes: item.likes,
                  dislikes: item.dislikes,
                  userReaction: item.userReaction,
                  isFavorite: item.isFavorite ? "true" : "false",
                },
              })
            }
          >
            <TouchableOpacity onPress={() => router.push({ pathname: "/ViewProfile", params: { id: item.user_id.toString() } })} >
              <Text style={styles.user}>{item.user}</Text>
            </TouchableOpacity>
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
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Ionicons name="eye" size={16} color="#444" />
                  <Text style={styles.statText}>125</Text>
                </View>
                <View style={styles.stat}>
                  <Ionicons name="thumbs-up" size={16} color="#444" />
                  <Text style={styles.statText}>{item.likes}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                {item.isFavorite ? (
                  <GradientHeart size={24} animate={true} />
                ) : (
                  <Ionicons name="heart-outline" size={24} color="crimson" />
                )}
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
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

  searchBar: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 10,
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
    backgroundColor: '#F5EBDD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 15,
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    alignItems: "center",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 20,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    marginLeft: 6,
    color: "#444",
    fontSize: 13,
  },
  iconButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },

  dropdownButton: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
},
searchRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
},
selectedTagsContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  marginTop: 10,
  gap: 6,
},
selectedTag: {
  backgroundColor: "#fff",
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: "#ccc",
},
selectedTagText: {
  fontSize: 13,
  color: "#333",
},
});
