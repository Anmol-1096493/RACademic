import {Link} from "expo-router";
import {
    View, ScrollView,
    Text, StyleSheet
} from "react-native";
import BasicButton from "../components/Button";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {BASE_URL} from "@/src/constants";
import { useNavigation } from 'expo-router';
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Feather} from "@expo/vector-icons";


export default function profileScreen() {
    // kunnen navigeren naar andere pagina's || gebruikerinfo en als het aangepast wordt.
    const navigation = useNavigation();
    //Nog aanpassen
    const [userData, setUserData] = useState({ name: 'Naam', email: 'email@hr.nl'})


    //backend.
    useEffect(() => {
    const fetchProfileData = async () => {
        try {
            const storedEmail = await AsyncStorage.getItem('userEmail');
            if (!storedEmail) {
                console.log("Geen email gevonden");
                return;
            }
            const response = await axios.get(`${BASE_URL || "http://localhost:8080"}/profile?email=${storedEmail}`);
            setUserData({
                name: response.data.displaynaam,
                email: response.data.email,
            });
        } catch (error) {
            console.log("Fout bij ophalen profielgegevens:", error);
        }
    };

    fetchProfileData();
}, []);

    //Nog aanpassen
    const blocking = () => {
        (navigation as any).replace('login');
    }

    return (
        <View style={{ flex: 1 }}>
        <View style={styles.header}/>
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

           <BasicButton
                text="Blokkeer gebruiker"
                iconName="slash"
                onPress={blocking}
                accessibilityLabel="blokkeer gebruiker"
                accessibilityHint="Druk om de gebruiker te blokkeren"
                containerStyle={{width: 200, alignSelf: 'center', marginBottom: 25}}
            />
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

