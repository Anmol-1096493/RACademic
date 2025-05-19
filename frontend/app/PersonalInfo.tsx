import {Link} from "expo-router";
import {
    View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {BASE_URL} from "@/src/constants";
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PersonalInfoScreen() {
    const navigation = useNavigation();
    const [userData, setUserData] = useState({
        displaynaam: "",
        email: "",
        aangemaakt_op: ""
    });


    useEffect(() => {
        const fetchData = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('userEmail');
                const response = await axios.get(`${BASE_URL || "http://localhost:8080"}/info?email=${storedEmail}`);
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
            <View style={styles.header} />
            <ScrollView contentContainerStyle={styles.container}>
                <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#004" />
                </Pressable>
                <View style={styles.profilePicture}>
                <View style={styles.avatar}>
                    <Image
                        source={require("../assets/images/profile.png")}
                        style={styles.avatarImage}
                    />
                </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Volledige naam</Text>
                    <Text style={styles.value}>{userData.displaynaam}</Text>
                    <Text style={styles.label}>E-mailadres</Text>
                    <Text style={styles.value}>{userData.email}</Text>
                    <Text style={styles.label}>Account aangemaakt op</Text>
                    <Text style={styles.value}>{new Date(userData.aangemaakt_op).toLocaleDateString('nl-NL')}</Text>
                </View>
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
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: "#F7EEDF",
    },
    infoContainer: {
        alignItems: "center",
        marginBottom: 20,
    },
    profilePicture: {
        marginBottom: 10,
        alignItems: "center",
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
        resizeMode: "contain",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#555',
    },
    section: {
        backgroundColor: "#F7EEDF",
        padding: 15,
        borderRadius: 10,
    },
    label: {
        fontWeight: "bold",
        fontSize: 16,
        marginTop: 16,
        color: "#232121",
        marginBottom: 5,
    },
    backButton: {
        position: 'absolute',
        top: 10,
        left: 20,
        zIndex: 1,
        padding: 10,
    },
    value: {
        fontSize: 16,
        marginTop: 4,
        color: "#333",
        fontWeight: "semibold",
        backgroundColor: "#ffffff",
        padding: 10,
        borderRadius: 3,
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(121,121,121,0.65)',
    },
});
