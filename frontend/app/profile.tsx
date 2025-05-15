import {Link} from "expo-router";
import {
    View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import {Feather} from "@expo/vector-icons";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import {BASE_URL} from "@/src/constants";
import { useNavigation } from 'expo-router';
import axios from 'axios';
import { Pressable } from 'react-native';


export default function profileScreen() {
    // kunnen navigeren naar andere pagina's || gebruikerinfo en als het aangepast wordt.
    const navigation = useNavigation();
    const [userData, setUserData] = useState({ name: 'Naam', email: 'email@hr.nl'})

    useEffect(() => {
        axios.get('http://localhost:8080/api/user')
            // haalt de data op waarmee de user is ingelogd || print error naar console als er iets fouts gaat
            .then (response => setUserData(response.data))
            .catch (error => console.log(error));
    }, []);

    const handleLogout = () => {
        (navigation as any).replace('login');
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.profilePicture}>
                <View style={styles.avatar}>
                    <Image
                        source={require("../assets/images/profile.png")}
                        style={styles.avatarImage}
                    />
                </View>
                <Text  style={styles.name}>{userData.name}</Text>
                <Text style={styles.email}>{userData.email}</Text>
            </View>

            <View style={styles.section}>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Persoonlijke informatie</Text>
                </Pressable>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Account</Text>
                </Pressable>
            </View>

            <Text style={styles.support}>Support</Text>
            <View style={styles.section}>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Contact</Text>
                </Pressable>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Help</Text>
                </Pressable>
            </View>

            <BasicButton
                text="Uitloggen"
                onPress={handleLogout}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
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
        color: '#888',
    },
    section: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 12,
        marginBottom: 20,
    },
    row: {
        paddingVertical: 12,
    },
    rowText: {
        fontSize: 16,
        color: '#444',
    },
    support: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
        color: '#004',
    },
    logoutButton: {
        backgroundColor: '#d21f62',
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

