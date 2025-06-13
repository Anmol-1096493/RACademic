import { useRouter, useLocalSearchParams } from "expo-router";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import GradientHeart from "../components/GradientHeart";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "@/src/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SourceDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const {
    id,
    title,
    description,
    user,
    user_id,
    time,
    tags,
    likes,
    dislikes,
    userReaction,
  } = params;

  const [gebruiker_id, setGebruiker_id] = useState<number | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const [reaction, setReaction] = useState<"like" | "dislike" | null>(
    userReaction === "like" || userReaction === "dislike" ? userReaction : null
  );
  const [likeCount, setLikeCount] = useState(Number(likes));
  const [dislikeCount, setDislikeCount] = useState(Number(dislikes));

  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        let temp_userId;
        let temp_token;
        if (Platform.OS === "web") {
          temp_userId = localStorage.getItem("userId");
          temp_token = localStorage.getItem("accessToken");
        } else {
          temp_userId = await AsyncStorage.getItem("userId");
          temp_token = await AsyncStorage.getItem("accessToken");
        }
        if (temp_userId) setGebruiker_id(parseInt(temp_userId));
        if (temp_token) setToken(temp_token);
      } catch (err) {
        console.error("Fout bij ophalen gebruikerId/token:", err);
      }
    };

    loadUserData();
  }, []);

  //Check of bron is favoriet
  useEffect(() => {
    const checkFavorite = async () => {
      if (!gebruiker_id || !token) return;

      try {
        const response = await fetch(`${BASE_URL}/favorites`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();

        const isFav = data.some((item: any) => item.id.toString() === id?.toString());
        setFavorite(isFav);
      } catch (err) {
        console.error("Fout bij ophalen favorieten:", err);
      }
    };

    checkFavorite();
  }, [id, gebruiker_id, token]);

  const SendReaction = async (
    bron_id: string,
    gebruiker_id: number,
    reactie: "like" | "dislike" | null
  ): Promise<{ likes: number; dislikes: number } | null> => {
    try {
      const response = await fetch(`${BASE_URL}/reactions`, {
        method: "POST",
        headers: {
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

  const toggleReaction = async (type: "like" | "dislike") => {
    if (!gebruiker_id) {
      console.error("Geen gebruiker_id");
      return;
    }

    let nieuweReactie: "like" | "dislike" | null = type;
    if (reaction === type) {
      nieuweReactie = null;
    }

    const result = await SendReaction(String(id), gebruiker_id, nieuweReactie);

    if (result) {
      setReaction(nieuweReactie);
      setLikeCount(result.likes);
      setDislikeCount(result.dislikes);
    } else {
      console.error("Backend update failed, UI blijft gelijk.");
    }
  };

  const toggleFavorite = async () => {
    if (!gebruiker_id || !token) {
      console.error("Geen gebruiker_id of token beschikbaar");
      return;
    }

    if (favorite) {
      // Unfavorite
      try {
        const response = await fetch(
          `${BASE_URL}/favorites/${gebruiker_id}/${id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          console.error("Serverfout bij verwijderen favoriet:", errorData.message);
          return;
        }

        setFavorite(false);
      } catch (err) {
        console.error("Netwerkfout bij verwijderen favoriet:", err);
      }
    } else {

      try {
        const response = await fetch(
          `${BASE_URL}/favorites/${gebruiker_id}/${id}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          console.error("Serverfout bij toevoegen favoriet:", errorData.message);
          return;
        }

        setFavorite(true);
      } catch (err) {
        console.error("Netwerkfout bij toevoegen favoriet:", err);
      }
    }
  };

  const tagList =
    Array.isArray(tags) ? tags :
    typeof tags === "string" ? tags.split(",") :
    [];

  return (
    <LinearGradient
      colors={["#B41E4B", "#D3104C", "#F53C46"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="x" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.metaRow}>
            <View style={styles.metaLeft}>
              <TouchableOpacity onPress={() => router.push({ pathname: "/ViewProfile", params: { id: user_id?.toString() } })}>
                <Text style={styles.username}>{user}</Text>
              </TouchableOpacity>
              <Text style={styles.time}>{time}</Text>
            </View>
            <TouchableOpacity onPress={toggleFavorite}>
              {favorite ? (
                <GradientHeart size={28} animate={true} />
              ) : (
                <Ionicons name="heart-outline" size={28} color="#444" />
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.tagsContainer}>
            {tagList.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Feather name="eye" size={16} color="#444" />
              <Text style={styles.statText}>125</Text>
            </View>
            <View style={styles.stat}>
              <Feather name="thumbs-up" size={16} color="#444" />
              <Text style={styles.statText}>{likeCount}</Text>
            </View>
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>

          <Text style={styles.section}>Beoordeel deze bron:</Text>
          <View style={styles.reactionButtons}>
            <TouchableOpacity onPress={() => toggleReaction("like")} style={styles.iconButton}>
              <Ionicons name={reaction === "like" ? "thumbs-up" : "thumbs-up-outline"} size={20} color="green" />
              <Text style={styles.rateText}>{likeCount}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggleReaction("dislike")} style={styles.iconButton}>
              <Ionicons name={reaction === "dislike" ? "thumbs-down" : "thumbs-down-outline"} size={20} color="red" />
              <Text style={styles.rateText}>{dislikeCount}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  metaLeft: {
    flexDirection: "column",
  },
  username: {
    fontWeight: "bold",
    color: "#444",
    fontSize: 16,
  },
  time: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
    marginBottom: 15,
  },
  tag: {
    backgroundColor: '#F5EBDD',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 13,
    color: "#333",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginBottom: 20,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    color: "#444",
    marginLeft: 6,
    fontSize: 13,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
    color: "#444",
  },
  description: {
    color: "#444",
    fontSize: 15,
    lineHeight: 22,
  },
  section: {
    marginTop: 30,
    marginBottom: 10,
    color: "#444",
    fontWeight: "bold",
    fontSize: 16,
  },
  reactionButtons: {
    flexDirection: "row",
    gap: 30,
    marginTop: 10,
  },
  iconButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  rateText: {
    fontSize: 16,
    color: "#444",
  },
});
