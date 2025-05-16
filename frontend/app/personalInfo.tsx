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
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PersonalInfoScreen() {
    const [userData, setUserData] = useState({
        displaynaam: "",
        email: "",
        aangemaakt_op: ""
    });


    useEffect(() => {
        const fetchData = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('userEmail');
                const response = await axios.get(`${BASE_URL || "http://localhost:8080"}/profile?email=${storedEmail}`);
                setUserData({
                    displaynaam: response.data.displaynaam,
                    email: response.data.email,
                    aangemaakt_op: response.data.aangemaakt_op,
                });
            } catch (error) {
                console.error("Fout bij ophalen data", error);
            }
        };
        fetchData();
    }, []);

    return (
        <View style={{ flex: 1 }}>
            <View style={styles.header}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.infoContainer}>
                    <Image
                        source={require("../assets/images/profile.png")}
                        style={styles.avatarImage}
                    />
                    <Text  style={styles.title}>{userData.displaynaam}</Text>
                    <Text style={styles.subtitle}>{userData.email}</Text>
                </View>

                <View style ={styles.section}>
                    <Text  style={styles.label}>Naam</Text>
                    <Text style={styles.value}>{userData.displaynaam}</Text>
                    <Text  style={styles.title}>E-mailadres</Text>
                    <Text style={styles.subtitle}>{userData.email}</Text>
                    <Text  style={styles.title}>Acount aangemaakt op</Text>
                    <Text style={styles.subtitle}>{new Date(userData.aangemaakt_op).toLocaleDateString('nl-NL')}</Text>
                </View>
            </ScrollView>
        </View>
    );
}