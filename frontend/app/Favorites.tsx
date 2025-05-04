import React, {useState} from "react";
import { View, Text, ScrollView, StyleSheet,TouchableOpacity, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import GradientHeart from '../components/GradientHeart';


interface FavoriteItem {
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

export default function FavoritesScreen() {
    const [favorites, setFavorites] = useState<FavoriteItem[]> ([
  {
    id: "1",
    user: "Jan Test",
    time: "5 min ago",
    title: "How to Install Linux?",
    description: "A guide on how to install Linux on your computer.",
    tags: ["linux", "installation"],
    likes: 150,
    dislikes: 5,
    userReaction: null,
  },
  {
    id: "2",
    user: "Jule Test",
    time: "10 min ago",
    title: "What is React Native?",
    description: "An explanation of what React Native is.",
    tags: ["react", "native"],
    likes: 200,
    dislikes: 2,
    userReaction: null,
  },
]);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const allTags = Array.from(new Set(favorites.flatMap(item => item.tags)));

    const increasedLike = (id: string) => {
      setFavorites((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;

          if (item.userReaction === "like") {
            return {...item, likes: item.likes - 1, userReaction: null};
          } else if (item.userReaction === "dislike") {
            return {
              ...item,
              likes: item.likes + 1,
              dislikes: item.dislikes - 1,
              userReaction: "like",
            };
          } else {
            return {...item, likes: item.likes + 1, userReaction: "like"};
          }

        })
      );
    };


    const increasedDislike = (id: string) => {
      setFavorites((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;

          if (item.userReaction === "dislike") {
            return { ...item, dislikes: item.dislikes - 1, userReaction: null };
          } else if (item.userReaction === "like") {
            return {
              ...item,
              dislikes: item.dislikes + 1,
              likes: item.likes - 1,
              userReaction: "dislike",
            };
          } else {
            return { ...item, dislikes: item.dislikes + 1, userReaction: "dislike" };
          }
        })
      );
    };


    const toggleReaction = (id: string, type: "like" | "dislike") => {
    setFavorites(prev =>
      prev.map(item => {
        if (item.id !== id) return item;

        if (item.userReaction === type) {
          return {
            ...item,
            [type === "like" ? "likes" : "dislikes"]: item[type === "like" ? "likes" : "dislikes"] - 1,
            userReaction: null
          };
        } else {
          return {
            ...item,
            likes: item.likes + (type === "like" ? 1 : item.userReaction === "like" ? -1 : 0),
            dislikes: item.dislikes + (type === "dislike" ? 1 : item.userReaction === "dislike" ? -1 : 0),
            userReaction: type
          };
        }
      })
    );
  };

    const toggleFavorite = (id: string) => {
      setFavorites(prev =>
        prev.map(item =>
          item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    )
  );
};


      return (
    <LinearGradient
      colors={["#B41E4B", "#D3104C", "#F53C46"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}>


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
          onPress={() => setShowDropdown(prev => !prev)}
        >
          <Ionicons name="filter" size={20} color="#333" />
        </TouchableOpacity>
    </View>

    {selectedTags.length > 0 && (
      <View style={styles.selectedTagsContainer}>
        {selectedTags.map(tag => (
          <TouchableOpacity
            key={tag}
            onPress={() => setSelectedTags(selectedTags.filter(t => t !== tag))}
            style={styles.selectedTag}
          >
            <Text style={styles.selectedTagText}>{tag} ✕</Text>
          </TouchableOpacity>
        ))}
      </View>
    )}

    {showDropdown && (
    <View style={styles.dropdown}>

       <ScrollView style={{ maxHeight: 150 }}>
      {allTags.map(tag => (
        <TouchableOpacity
          key={tag}
          style={[
            styles.dropdownItem,
            selectedTags.includes(tag) && { backgroundColor: "#ddd", borderRadius: 6 },
          ]}
          onPress={() => {
            if (selectedTags.includes(tag)) {
              setSelectedTags(selectedTags.filter(t => t !== tag));
            } else {
              setSelectedTags([...selectedTags, tag]);
            }
          }}
        >
          <Text style={styles.dropdownItemText}>
            {selectedTags.includes(tag) ? "✓ " : ""}
            {tag}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
)}

      <ScrollView style={{ marginTop: 10 }}>
        {favorites.filter(item =>
        (item.title + item.description + item.tags.join(" "))
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
        )
          .filter(item =>selectedTags.length === 0 || selectedTags.every(tag => item.tags.includes(tag)))
          .map((item) => (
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
              <TouchableOpacity onPress={() => increasedLike(item.id)} style={styles.iconButton}>
                <Ionicons name={item.userReaction === "like" ? "thumbs-up" : "thumbs-up-outline"} size={20} color="green" />
                <Text style={styles.statText}>{item.likes}</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => increasedDislike(item.id)} style={styles.iconButton}>
                <Ionicons name={item.userReaction === "dislike" ? "thumbs-down" : "thumbs-down-outline"} size={20} color="red" />
                <Text style={styles.statText}>{item.dislikes}</Text>
              </TouchableOpacity>

            </View>
                <TouchableOpacity>
                  {item.userReaction === "like" ? (
                    <GradientHeart size={24} animate={true} />
                  ) : (
                    <Ionicons name="heart-outline" size={24} color="crimson" />
                  )}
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
    backgroundColor: "#f1eaea",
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


});