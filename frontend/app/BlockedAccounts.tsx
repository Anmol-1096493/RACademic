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
