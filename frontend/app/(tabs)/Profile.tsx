import {Link} from "expo-router";
import {
    View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../../components/Button";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {BASE_URL} from "@/src/constants";
import { useNavigation } from 'expo-router';
import { useRouter } from "expo-router";
import axios from 'axios';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function ProfileScreen() {
  const router = useRouter();
  const [userData, setUserData] = useState({ name: "Naam", email: "email@hr.nl" });
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const storedRole = await AsyncStorage.getItem("userRole");
        const storedEmail = await AsyncStorage.getItem("userEmail");
        if (!storedEmail) {
          console.log("Geen email gevonden");
          return;
        }
        const response = await axios.get(`${BASE_URL}/profile?email=${storedEmail}`);
        setUserData({
          name: response.data.displaynaam,
          email: response.data.email,
        });
        setUserRole(storedRole);
      } catch (error) {
        console.log("Fout bij ophalen profielgegevens:", error);
      }
    };
    fetchProfileData();
  }, []);

  const handleLogout = async () => {
      try {
          await AsyncStorage.removeItem("userRole");
          await AsyncStorage.removeItem("userEmail");
          router.replace('..//Login');
      } catch (error) {
          console.error(error);
      }
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profilePicture}>
          <View style={styles.avatar}>
            <Image
              source={require("../../assets/images/profile.png")}
              style={styles.avatarImage}
            />
          </View>
          <Text style={styles.name}>{userData.name}</Text>
          <Text style={styles.email}>{userData.email}</Text>
        </View>

        <View style={styles.section}>
          <Link href="/PersonalInfo" asChild>
            <Pressable style={styles.row}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Image
                  source={require("../../assets/images/info.png")}
                  style={{ width: 20, height: 20, marginRight: 15, resizeMode: "contain" }}
                />
                <Text style={styles.rowText}> Persoonlijke informatie</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="gray" />
            </Pressable>
          </Link>

          <Link href="/Account" asChild>
            <Pressable style={styles.row}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Image
                  source={require("../../assets/images/account.png")}
                  style={{ width: 25, height: 25, marginRight: 15, resizeMode: "contain" }}
                />
                <Text style={styles.rowText}>Account</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="gray" />
            </Pressable>
          </Link>
        </View>


        {userRole === "admin" && (
          <>
              {/*
            <Link href="/BlockedAccounts" asChild>
              <Pressable style={styles.row}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require("../../assets/images/blockedusers.png")}
                    style={{ width: 22, height: 22, marginRight: 15, resizeMode: "contain" }}
                  />
                  <Text style={styles.rowText}>Geblokkeerde accounts</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="gray" />
              </Pressable>
            </Link>
            */}

            <Link href="/Register" asChild>
              <Pressable style={styles.row}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require("../../assets/images/admintools.png")}
                    style={{ width: 22, height: 22, marginRight: 15, resizeMode: "contain" }}
                  />
                  <Text style={styles.rowText}>Admin tools</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="gray" />
              </Pressable>
            </Link>
          </>
        )}

        {userRole !== "admin" && (
          <>
            <Text style={styles.support}>Support</Text>
            <View style={styles.section}>
              <Link href="/Contact" asChild>
                <Pressable style={styles.row}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                      source={require("../../assets/images/contact.png")}
                      style={{ width: 20, height: 20, marginRight: 15, resizeMode: "contain" }}
                    />
                    <Text style={styles.rowText}> Contact</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="gray" />
                </Pressable>
              </Link>

              <Link href="/Help" asChild>
                <Pressable style={styles.row}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                      source={require("../../assets/images/help.png")}
                      style={{ width: 23, height: 23, marginRight: 13, resizeMode: "contain" }}
                    />
                    <Text style={styles.rowText}> Help</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="gray" />
                </Pressable>
              </Link>
            </View>
          </>
        )}
          <BasicButton text="Uitloggen" onPress={handleLogout} />
      </ScrollView>
    </View>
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
        padding:1,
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
    support: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
        color: '#004',
    },
    logoutButton: {
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 16,
    },
    logoutText: {
        color: "#F7EEDF",
        fontSize: 16,
        fontWeight: "bold",
    },
});

