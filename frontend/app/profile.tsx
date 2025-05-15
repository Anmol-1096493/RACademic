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
        // profiel,naam , email gedeelte
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.profilePicture}>
                <View style={styles.avatar}
                    <image source={require('../assets/images/profile.png')}
                            style={styles.avatarImage}
                    />
                </View>
                <Text  style={styles.name}>{userData.name}</Text>
                <Text style={styles.email}>{userData.email}</Text>
            </View>

            // info gedeelte
            <View style={styles.section}>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Persoonlijke informatie</Text>
                </Pressable>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Account</Text>
                </Pressable>
            </View>

            //support gedeelte
            <Text style={styles.support}>Support</Text>
            <View style={styles.section}>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Contact</Text>
                </Pressable>
                <Pressable style={styles.row}>
                    <Text style={styles.rowText}>Help</Text>
                </Pressable>
            </View>

            //logout button
            <BasicButton
                text="Log uit"
                onPress={handleLogin}
            />
        </ScrollView>
    );
}

