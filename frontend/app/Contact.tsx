import {Link} from "expo-router";
import {
    View, TextInput, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import {Feather} from "@expo/vector-icons";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {BASE_URL} from "@/src/constants";
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from 'expo-router';
import axios from 'axios';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from 'react-native-gesture-handler';


export default function ContactScreen() {
  const handlePress = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Kan URL niet openen");
    }
  };


    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={styles.header} />
                <ScrollView contentContainerStyle={styles.container}>
                    <View style={styles.profilePicture}>
                        <View style={styles.avatar}>
                            <Image
                                source={require("../assets/images/profile.png")}
                                style={styles.avatarImage}
                            />
                        </View>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.row}>
                            <Text style={styles.rowText}>Telefoon:</Text>
                            <TouchableOpacity onPress={() => handlePress("tel:0107940000")}>
                                <Text style={[styles.rowText, {color: '#007AFF'}]}>0107940000</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.rowText}>E-mail:</Text>
                            <TouchableOpacity onPress={() => handlePress("mailto:info@hogeschoolrotterdam.nl")}>
                                <Text style={[styles.rowText, { color: '#007AFF' }]}>info@hogeschoolrotterdam.nl</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.rowText}>Route:</Text>
                            <TouchableOpacity onPress={() => handlePress('https://www.google.com/maps?q=Hogeschool+Rotterdam+Museumpark+40')}>
                                <Text style={[styles.rowText, { color: '#007AFF' }]}>Museumpark 40 Rotterdam</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </GestureHandlerRootView>
        );
    }


const styles = StyleSheet.create({
  header: {
    backgroundColor: "#d3104c",
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#F7EEDF",
  },
  profilePicture: {
    marginBottom: 25,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    backgroundColor: "#00b0eb",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderRadius: 50,
  },
  avatarImage: {
    height: 50,
    width: 50,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: '#525252',
  },
  section: {
    backgroundColor: "#F7EEDF",
    borderRadius: 3,
    padding: 1,
    marginBottom: 20,
  },
  row: {
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  rowText: {
    fontSize: 16,
    color: '#232121',
  },
});