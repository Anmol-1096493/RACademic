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
import { Platform } from "react-native";
import {Feather} from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function userScreen() {
    const navigation = useNavigation();
    const {id} = useLocalSearchParams();
    const [rol, setRol] = useState("user");
    const [userData, setUserData] = useState({name: 'Naam', email: 'email@hr.nl'})
    const [modal, setModal] = useState(false);
    const [reason, setReason] = useState<string | " ">(" ");
    const [isBlocked, setIsBlocked] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                let temp_rol;
                if (Platform.OS === 'web') {
                    temp_rol = localStorage.getItem("userRole")
                    console.log("Web rol:", temp_rol);
                } else {
                    temp_rol= await AsyncStorage.getItem("userRole");
                }
                setRol(temp_rol || "user");

                const userResponse = await axios.get(`${BASE_URL}/user/${id}`);
                setUserData({
                    name: userResponse.data.displaynaam,
                    email: userResponse.data.email,
                });
                const checkBlocked = await axios.get(`${BASE_URL}/blocked-users?email=${userResponse.data.email}`);
                setIsBlocked(checkBlocked.data.isBlocked);
            } catch (error) {
                console.log("Fout bij ophalen profielgegevens:", error);
            }
        })();
    }, [id]);

    const blockUser = async () => {
        if (!reason || reason.trim() === "") return Alert.alert("Geen reden opgegeven", "Selecteer een reden");
        try {
            let token;
            if (Platform.OS === 'web') {
                token = localStorage.getItem("accessToken");
            } else {
                token = await AsyncStorage.getItem("accessToken");
            }
            console.log("JWT", token);
            await axios.post(`${BASE_URL}/block-user`, {
                email: userData.email,
                reden: reason,
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });
             console.log("JWT", token);
            Alert.alert("Voltooid", "Gebruiker is geblokkeerd");
            setIsBlocked(true);
            setModal(false);
        } catch (error) {
            console.log("Fout bij blokkeren gebruiker:", error);
            Alert.alert("Fout", "Fout bij blokkeren gebruiker");
        }
    }

    const unblockUser = async () => {
        try {
            let token;
            if (Platform.OS === 'web') {
                token = localStorage.getItem("accessToken");
            } else {
                token = await AsyncStorage.getItem("accessToken");
            }

            await axios.post(`${BASE_URL}/unblock-user`, {
                email: userData.email,
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });
            Alert.alert("Voltooid", "Gebruiker is gedeblokkeerd");
            setIsBlocked(false);
            setModal(false);
        } catch (error) {
            console.log("Fout bij deblokkeren gebruiker:", error);
            Alert.alert("Fout", "Fout bij deblokkeren gebruiker");
        }
    }

    console.log("Verzend naar backend:", {
  email: userData.email,
  reden: reason,
});
console.log("Opgehaalde id uit URL:", id);
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => navigation.goBack()}>
                <Feather name="x" size={28} color="#d3104c" style={{marginTop: 40, marginLeft: 15}}/>
            </TouchableOpacity>
            <View style={styles.profilePicture}>
                <View style={styles.avatar}>
                    <Image
                        source={require("../assets/images/profile.png")}
                        style={styles.avatarImage}
                    />
                </View>
                <Text style={styles.name}>{userData.name}</Text>
                <Text style={styles.email}>{userData.email}</Text>
            </View>
            <Modal
                visible={modal}
                transparent={true}
                animationType="fade"
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalWindow}>
                        <Text style={styles.modalTitle}>Blokkeren</Text>
                        <Text style={styles.modalText}>Wil je {userData.name} blokkeren?</Text>
                        <Picker
                            selectedValue={reason}
                            onValueChange={itemValue => setReason(itemValue)}
                            mode="dialog"
                            style={styles.picker}>
                            <Picker.Item label="Selecteer een reden" value=""/>
                            <Picker.Item label="Spam" value="Spam"/>
                            <Picker.Item label="Ongepast gedrag" value="Ongepast gedrag"/>
                            <Picker.Item label="Geen student" value="Geen student"/>
                            <Picker.Item label="Andere reden" value="Andere reden"/>
                        </Picker>
                        <View style={styles.modalButtonContainer}>
                            <TouchableOpacity onPress={() => setModal(false)}>
                                <Text style={styles.cancelButton}>Annuleren</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={blockUser}>
                                <Text style={styles.blockButton}>Blokkeren</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            {rol === "admin" && (
            <BasicButton
                text={isBlocked ? "Deblokkeren" : "Blokkeer gebruiker"}
                iconName="slash"
                onPress={() => {
                    if (isBlocked) {
                        unblockUser()
                    } else {
                        setModal(true)
                    }
                }}
                accessibilityLabel={isBlocked ? "deblokkeer gebruiker" : "blokkeer gebruiker"}
                accessibilityHint="Druk om de gebruiker te blokkeren of the deblokkeren"
                containerStyle={{width: 250, alignSelf: 'center', marginBottom: 25}}
            />)}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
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
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(49,49,49,0.5)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalWindow: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        width: 300,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    modalText: {
        marginBottom: 20,
    },
    picker: {
        backgroundColor: '#F5EDE1',
        marginBottom: 20,
    },
    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cancelButton: {
        padding: 10,
        backgroundColor: '#EEE',
        color: 'black',
        borderRadius: 6,
    },
    blockButton: {
        padding: 10,
        backgroundColor: '#d3104c',
        color: 'white',
        borderRadius: 6,
    }
});

