import { useRouter, useLocalSearchParams } from "expo-router";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import GradientHeart from "../components/GradientHeart";
import React, { useState } from "react";

export default function SourceDetailScreen() {
  const router = useRouter();
  const {
    title,
    description,
    user,
    userId,
    time,
    tags,
    likes,
    dislikes,
    userReaction,
    isFavorite,
  } = useLocalSearchParams();

  const [reaction, setReaction] = useState<"like" | "dislike" | null>(
    userReaction === "like" || userReaction === "dislike" ? userReaction : null
  );
  const [likeCount, setLikeCount] = useState(Number(likes));
  const [dislikeCount, setDislikeCount] = useState(Number(dislikes));

  const toggleReaction = (type: "like" | "dislike") => {
    if (reaction === type) {
      if (type === "like") setLikeCount(prev => prev - 1);
      else setDislikeCount(prev => prev - 1);
      setReaction(null);
    } else {
      if (type === "like") {
        setLikeCount(prev => prev + 1);
        if (reaction === "dislike") setDislikeCount(prev => prev - 1);
      } else {
        setDislikeCount(prev => prev + 1);
        if (reaction === "like") setLikeCount(prev => prev - 1);
      }
      setReaction(type);
    }
  };

  const isTrue = (val: any) => val === true || val === "true";
  const [favorite, setFavorite] = useState(isTrue(isFavorite));

  const tagList =
    Array.isArray(tags) ? tags :
    typeof tags === "string" ? tags.split(",") :
    [];

  const toggleFavorite = () => {
    setFavorite((prev) => !prev);
  };

  return (
    <LinearGradient
      colors={["#B41E4B", "#D3104C", "#F53C46"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      {/* Topbar over de gradient */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="x" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Witte kaart met content */}
      <View style={styles.card}>
        <ScrollView contentContainerStyle={styles.content}>

          {/* Gebruiker + tijd */}
          <View style={styles.metaRow}>
            <View style={styles.metaLeft}>
                <TouchableOpacity onPress={() => router.push({ pathname: "/ViewProfile", params: { id: userId?.toString() } })}>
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

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {tagList.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Stats */}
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

          {/* Titel & beschrijving */}
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>

          {/* Beoordeling */}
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
