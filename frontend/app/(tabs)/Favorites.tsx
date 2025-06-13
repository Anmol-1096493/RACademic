import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import GradientHeart from "../../components/GradientHeart";
import { BASE_URL } from "@/src/constants";
import { useRouter } from "expo-router";
import FilterModal from "../Filter";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

interface FavoriteItem {
  id: string;
  user_id: number | string;
  user_displaynaam: string;
  time: string;
  title: string;
  description: string;
  tags: string[];
  likes: number;
  dislikes: number;
  userReaction: "like" | "dislike" | null;
  isFavorite: boolean;
}

const screenWidth = Dimensions.get("window").width;

const SendReaction = async (
  bron_id: string,
  gebruiker_id: number,
  reactie: "like" | "dislike" | null
): Promise<{ likes: number; dislikes: number } | null> => {
  try {
    let token;
    if (Platform.OS === "web") {
      token = localStorage.getItem("accessToken");
    } else {
      token = await AsyncStorage.getItem("accessToken");
    }

    const response = await fetch(`${BASE_URL}/reactions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ bron_id, gebruiker_id, reactie }),
    });

    if (!response.ok) {
      console.error("Reactie niet opgeslagen");
      return null;
    }

    const data = await response.json();
    return { likes: data.likes, dislikes: data.dislikes };
  } catch (err) {
    console.error("Fout bij het versturen van reactie:", err);
    return null;
  }
};

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [gebruiker_id, setGebruiker_id] = useState<number | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const fetchGebruikerId = async () => {
    try {
      let idString;
      if (Platform.OS === "web") {
        idString = localStorage.getItem("userId");
      } else {
        idString = await AsyncStorage.getItem("userId");
      }
      if (idString) {
        const id = parseInt(idString, 10);
        setGebruiker_id(id);
        console.log("Gebruiker ID uit storage:", id);
      } else {
        console.error("⚠️ Geen gebruikerId gevonden in storage");
      }
    } catch (err) {
      console.error("Fout bij ophalen gebruikerId:", err);
    }
  };

  const fetchFavorites = async () => {
    if (gebruiker_id === null) return;

    try {
      let token;
      if (Platform.OS === "web") {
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

      const mappedData: FavoriteItem[] = data.map((item: any): FavoriteItem => ({
        ...item,
        likes: item.like,
        dislikes: item.dislike,
        time: item.time || item.timestamp || "",
        id: item.id.toString(),
        user_id: item.user_id,
        user_displaynaam: item.user_displaynaam,
        isFavorite: true,
      }));

      setFavorites(mappedData);
    } catch (err) {
      console.error("Fout bij ophalen favorieten:", err);
    }
  };

  useEffect(() => {
    fetchGebruikerId();
  }, []);

  useEffect(() => {
    if (gebruiker_id !== null) {
      fetchFavorites();
    }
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

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchFavorites();
    setRefreshing(false);
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const allTags = Array.from(new Set(favorites.flatMap((item) => item.tags)));
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const toggleReaction = async (id: string, type: "like" | "dislike") => {
    if (gebruiker_id === null) {
      console.error("⚠️ Kan geen reactie sturen zonder gebruiker_id");
      return;
    }

    setFavorites((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        let nieuweReactie: "like" | "dislike" | null = type;
        if (item.userReaction === type) {
          nieuweReactie = null;
        }

        return {
          ...item,
          userReaction: nieuweReactie,
        };
      })
    );

    const result = await SendReaction(id, gebruiker_id, type);

    if (result) {
      setFavorites((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          return {
            ...item,
            likes: result.likes,
            dislikes: result.dislikes,
            userReaction: type,
          };
        })
      );
    } else {
      console.error("Reactie update niet gelukt");
    }
  };

  const confirmRemoveFavorite = async () => {
    if (!selectedItemId || gebruiker_id === null) return;

    try {
      let token;
      if (Platform.OS === "web") {
        token = localStorage.getItem("accessToken");
      } else {
        token = await AsyncStorage.getItem("accessToken");
      }

      const response = await fetch(
        `${BASE_URL}/favorites/${gebruiker_id}/${selectedItemId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        setFavorites((prev) =>
          prev.filter((item) => item.id !== selectedItemId)
        );
      } else {
        console.error("Kon bron niet verwijderen:", response.status);
      }
    } catch (err) {
      console.error("Fout bij het verwijderen van de bron:", err);
    } finally {
      setSelectedItemId(null);
      setShowConfirm(false);
    }
  };

  return (
    <LinearGradient
      colors={["#B41E4B", "#D3104C", "#F53C46"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      {showConfirm && (
        <View style={styles.popupOverlay}>
          <View style={styles.popup}>
            <Text style={styles.popupText}>
              Weet je zeker dat je dit wilt verwijderen?
            </Text>
            <View style={styles.popupButtons}>
              <TouchableOpacity
                style={[styles.popupButton, { backgroundColor: "#28a745" }]}
                onPress={confirmRemoveFavorite}
              >
                <Text style={styles.popupButtonText}>Ja</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.popupButton, { backgroundColor: "#d3104c" }]}
                onPress={() => {
                  setShowConfirm(false);
                  setSelectedItemId(null);
                }}
              >
                <Text style={styles.popupButtonText}>Nee</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      <Text style={styles.title}>Mijn Favoriete Bronnen</Text>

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
          {selectedTags.map((tag) => (
            <TouchableOpacity
              key={tag}
              onPress={() =>
                setSelectedTags(selectedTags.filter((t) => t !== tag))
              }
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
        style={{ marginTop: 10 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {favorites
          .filter((item) =>
            (item.title + item.description + item.tags.join(" "))
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          )
          .filter(
            (item) =>
              selectedTags.length === 0 ||
              selectedTags.every((tag) => item.tags.includes(tag))
          )
          .map((item) => (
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
                    user: item.user_displaynaam,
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
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/ViewProfile",
                    params: { id: item.user_id.toString() },
                  })
                }
              >
                <Text style={styles.user}>{item.user_displaynaam}</Text>
              </TouchableOpacity>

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
                  <TouchableOpacity
                    onPress={() => toggleReaction(item.id, "like")}
                    style={styles.iconButton}
                  >
                    <Ionicons
                      name={
                        item.userReaction === "like"
                          ? "thumbs-up"
                          : "thumbs-up-outline"
                      }
                      size={20}
                      color="green"
                    />
                    <Text>{item.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => toggleReaction(item.id, "dislike")}
                    style={styles.iconButton}
                  >
                    <Ionicons
                      name={
                        item.userReaction === "dislike"
                          ? "thumbs-down"
                          : "thumbs-down-outline"
                      }
                      size={20}
                      color="red"
                    />
                    <Text>{item.dislikes}</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    setSelectedItemId(item.id);
                    setShowConfirm(true);
                  }}
                >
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
    backgroundColor: "#d3104c",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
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
    backgroundColor: "#F5EBDD",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginTop: 4,
  },
  tagText: {
    fontSize: 12,
    color: "#444",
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
  statText: {
    marginLeft: 4,
    marginRight: 8,
  },
  iconButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
  searchBar: {
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 10,
  marginTop: 15,
  },

  dropdownButton: {
  backgroundColor: "#fff",
  padding: 10,
  borderRadius: 10,
  marginTop: 10,
},
dropdownButtonText: {
  fontWeight: "bold",
  color: "#333",
},
dropdown: {
  backgroundColor: "#fff",
  marginTop: 5,
  borderRadius: 10,
  paddingVertical: 5,
  paddingHorizontal: 10,
},
dropdownItem: {
  paddingVertical: 8,
},
dropdownItemText: {
  color: "#444",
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

popupOverlay: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.4)",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 100,
  paddingHorizontal: 20,
},
popup: {
  backgroundColor: "#fff",
  padding: 20,
  borderRadius: 12,
  width: screenWidth * 0.85,
  maxWidth: 400,
  justifyContent: 'center',
  alignItems: 'center',
},
popupText: {
  fontSize: 22,
  fontWeight: "600",
  textAlign: "center",
  marginBottom: 20,
  flexWrap: "wrap",
},
popupButtons: {
  flexDirection: "row",
  justifyContent: "space-between",
  width: '100%',
  marginTop: 10,
},
popupButton: {
  flex: 1,
  paddingVertical: 10,
  borderRadius: 5,
  marginHorizontal: 5,
  justifyContent: 'center',
  alignItems: 'center',
},
popupButtonText: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 16,
},

});
