import {
    View, Text, StyleSheet, Alert
} from "react-native";
import BasicButton from "../components/Button";
import React, {useState, useEffect} from "react";
import {Image, Modal, TouchableOpacity} from "react-native";
import {BASE_URL} from "@/src/constants";
import {useNavigation, useLocalSearchParams} from 'expo-router';
import axios from 'axios';
import {Picker} from '@react-native-picker/picker';
import {Feather} from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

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
    const response = await axios.get(`${BASE_URL}/user/${id}`);
    const userId = response.data.id;
    (navigation as any).navigate("ViewProfile", { id });
  } catch (error) {
    console.error("Kon gebruiker niet ophalen:", error);
  }
};

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => handlePress(item.email)}
      style={styles.card}
    >
      <View style={styles.cardHeader}>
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
    <View style={styles.container}>
      <Text style={styles.title}>Geblokkeerde accounts</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Zoek op e-mail"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      {loading ? (
        <ActivityIndicator/>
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
  );
}
