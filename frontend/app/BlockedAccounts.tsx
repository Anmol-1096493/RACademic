import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator, Pressable,
} from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";
import {useNavigation } from 'expo-router';
import { Ionicons } from "@expo/vector-icons";
import { BASE_URL } from "@/src/constants";

export default function BlockedAccounts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [blockedAccounts, setBlockedAccounts] = useState([]);
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchBlockedAccounts = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/blocked-accounts`);
        setBlockedAccounts(response.data);
        setFilteredAccounts(response.data);
      } catch (error) {
        console.log("Fout, kon geblokkeerde accounts niet ophalen", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlockedAccounts();
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    const filtered = blockedAccounts.filter((account: any) =>
      account.email.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredAccounts(filtered);
  };

  const handlePress = async (email: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/user/by-email?email=${email}`);
    const userId = response.data.id;
    (navigation as any).navigate("ViewProfile", { id: userId });
  } catch (error) {
    console.error("Kon gebruiker niet ophalen:", error);
  }
};

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => handlePress(item.email)}
      style={styles.card}
      activeOpacity={0.8}
    >
      <View style={styles.cardHeader}>
        <Ionicons name="mail-outline" size={20} color="#d3104c" />
        <Text style={styles.email}>{item.email}</Text>
      </View>
      <Text style={styles.label}>
        Reden: <Text style={styles.value}>{item.reden}</Text>
      </Text>
      <Text style={styles.label}>
        Geblokkeerd op:{" "}
        <Text style={styles.value}>
          {new Date(item.geblokkeerd_op).toLocaleDateString("nl-NL", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}
        </Text>
      </Text>
    </TouchableOpacity>
  );

  return (
      <View style={{ flex: 1 }}>
        <View style={styles.header} />
        <View style={styles.container}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#004" />
          </Pressable>
            <Text style={styles.title}>Geblokkeerde accounts</Text>
            <TextInput
              style={styles.searchBar}
              placeholder="Zoek op e-mail"
              value={searchQuery}
              onChangeText={handleSearch}
            />
            {loading ? (
              <ActivityIndicator size="large" color="#d3104c" style={{ marginTop: 30 }} />
            ) : (
              <FlatList
                data={filteredAccounts}
                keyExtractor={(item) => item.email}
                renderItem={renderItem}
                ListEmptyComponent={
                  <Text style={styles.emptyText}>Geen geblokkeerde accounts gevonden.</Text>
                }
              />
            )}
          </View>
            </View>
        );
      }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7EEDF",
    padding: 20,
  },
  header: {
    backgroundColor: "#d3104c",
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
    marginTop: 40,
    textAlign: "center",
  },
  searchBar: {
    backgroundColor: "white",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  email: {
    marginLeft: 10,
    fontWeight: "bold",
    fontSize: 16,
    color: "#232121",
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 20,
    zIndex: 1,
    padding: 10,
  },
  label: {
    fontSize: 14,
    color: "#444",
    marginBottom: 2,
  },
  value: {
    fontWeight: "600",
    color: "#000",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#666",
  },
});
