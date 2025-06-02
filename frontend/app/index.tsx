import {Link} from "expo-router";
import {
    View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import {Feather} from "@expo/vector-icons";
import React, {useState} from "react";
import { useRouter } from 'expo-router';
import {Image} from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import Register from './Register';
import {BASE_URL} from "@/src/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    const [rememberMe, setRememberMe] = useState(false);
    const placeholderColor = "#888";
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };
    const validateEmail = (value: string) => /^\S+@hr\.nl$/i.test(value);
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const handleLogin = async () => {
        if (!validateEmail(email)) {
            Alert.alert("Ongeldig e-mailadres", "Gebruik een e-mailadres dat eindigt op @hr.nl");
            return;
        }
        if (!password) {
            Alert.alert("Wachtwoord vereist", "Voer je wachtwoord in.");
            return;
        }
        //  backend ophalen
        try {
            const response = await fetch(`${BASE_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    wachtwoord: password
                }),
            });

            const data = await response.json();

            if (response.ok) {
                await AsyncStorage.setItem("userEmail", data.user.email);
                await AsyncStorage.setItem("userDisplayName", data.user.displaynaam);
                await AsyncStorage.setItem("userRole", data.user.rol);
                Alert.alert("Succesvol ingelogd", "Je bent nu ingelogd!");
                router.replace('/SourcesScreen');
                setEmail("");
                setPassword("");
            } else {
                Alert.alert("Foutmelding", data.message || "Inloggen mislukt");
            }
        } catch (error) {
            console.error("Login error:", error);
            Alert.alert("Fout", "Er ging iets mis tijdens het inloggen.");
        }
    };

    return (
        <LinearGradient
            colors={["#B41E4B", "#D3104C", "#F53C46"]}
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            style={styles.gradient}
        >
            <KeyboardAvoidingView style={styles.container}
                                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                                  keyboardVerticalOffset={60}>
                <ScrollView
                    contentContainerStyle={{flexGrow: 1}}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.topSection}>
                        <Image source={require("../assets/images/logo.png")} resizeMode="contain" style={styles.logo}/>
                        <Text style={styles.title}>Get started now</Text>
                        <Text style={styles.subtitle}>Create an account or log in to explore our app</Text>
                    </View>
                    <View style={styles.toggleButtons}>
                        <TouchableOpacity
                            style={activeTab === "login" ? styles.activeTab : styles.inactiveTab}
                            onPress={() => setActiveTab("login")}
                        >
                            <Text style={styles.tabText}>Log in</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setActiveTab("register")}
                            activeOpacity={1}
                            style={activeTab === "register" ? styles.activeTab : styles.inactiveTab}
                        >
                            <Text style={styles.tabText}>Aanmelden</Text>
                        </TouchableOpacity>
                    </View>
                    {activeTab === "login" ? (
                        <View style={styles.form}>
                            <Text style={styles.label}>E-mailadres</Text>
                            <TextInput
                                value={email}
                                onChangeText={setEmail}
                                placeholder="E-mailadres"
                                placeholderTextColor={placeholderColor}
                                style={styles.input}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                            <Text style={styles.wachtwoord}>Wachtwoord</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    value={password}
                                    onChangeText={setPassword}
                                    placeholder="Wachtwoord"
                                    placeholderTextColor={placeholderColor}
                                    style={styles.passwordInput}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                                <TouchableOpacity
                                    onPress={toggleShowPassword}
                                    style={styles.eyeIcon}
                                    accessibilityRole="button"
                                    accessibilityLabel={showPassword ? "Verberg wachtwoord" : "Toon wachtwoord"}
                                >
                                    <Feather
                                        name={showPassword ? "eye" : "eye-off"}
                                        size={20}
                                        color="#888"
                                    />
                                </TouchableOpacity>
                            </View>

                            {/* } <View style={styles.optionsRow}>
                                <TouchableOpacity
                                    style={styles.checkboxContainer}
                                    onPress={() => setRememberMe(!rememberMe)}
                                >
                                    {rememberMe ? (
                                        <Feather name="check-square" size={17} color="black"/>
                                    ) : (
                                        <Feather name="square" size={17} color="black"/>
                                    )}
                                    <Text style={styles.checkboxLabel}>Onthoud mij</Text>
                                </TouchableOpacity>
                            </View> */}

                            <Link href="/(tabs)/Favorites" asChild>
                                <TouchableOpacity>
                                    <Text style={{color: "blue", fontSize: 18}}>Go to Favorites</Text>
                                </TouchableOpacity>
                            </Link>
                            <Link href="/SourcesScreen" asChild>
                                <TouchableOpacity>
                                    <Text style={{color: "blue", fontSize: 18}}>Ga naar bronnen</Text>
                                </TouchableOpacity>
                            </Link>
                            <Link href="/(tabs)/Profile" asChild>
                                <TouchableOpacity>
                                    <Text style={{color: "blue", fontSize: 18}}>Ga naar profiel</Text>
                                </TouchableOpacity>
                            </Link>
                            <Link href="/(tabs)/AddSource" asChild>
                                <TouchableOpacity>
                                    <Text style={{color: "blue", fontSize: 18}}>Adding source</Text>
                                </TouchableOpacity>
                            </Link>
                            <Link href="/ViewProfile" asChild>
                                <TouchableOpacity>
                                    <Text style={{color: "blue", fontSize: 18}}>View profile</Text>
                                </TouchableOpacity>
                            </Link>
                            <BasicButton
                                text="Log in"
                                onPress={handleLogin}
                            />
                        </View>
                    ) : (<Register/>)}
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7EEDF",
    },
    topSection: {
        height: '35%',
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
        backgroundColor: "#D3104C",
    },
    logo: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        marginBottom: 0,
        marginTop: 25,
    },
    gradient: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
        marginTop: 0,
        marginBottom: 5,
    },
    subtitle: {
        color: "white",
        marginTop: 10,
        textAlign: "center",
        marginBottom: 100,
        fontSize: 13,
    },
    form: {
        flex: 1,
        padding: 25,
        paddingTop: 30,
        backgroundColor: "transparent",
    },
    toggleButtons: {
        flexDirection: "row",
        marginBottom: 25,
        height: 50,
        backgroundColor: "#F0EDE4",
        borderRadius: 10,
        overflow: "hidden",
    },
    activeTab: {
        backgroundColor: "#FFFFFF",
        flex: 1,
        padding: 12,
        justifyContent: 'center',
        alignItems: "center",
    },
    inactiveTab: {
        backgroundColor: "#F0EDE4",
        flex: 1,
        padding: 10,
        alignItems: "center",
    },
    tabText: {
        fontWeight: "bold",
    },
    label: {
        marginTop: 10,
        marginBottom: 5,
        color: "#333",
        fontSize: 16,
    },
    wachtwoord: {
        marginTop: 20,
        marginBottom: 5,
        color: "#333",
        fontSize: 16
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        marginBottom: 10,
        fontSize: 16,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    passwordInput: {
        flex: 1,
        padding: 10,
        fontSize: 16,
    },
    eyeIcon: {
        padding: 10,
    },
    input: {
        backgroundColor: "white",
        padding: 10,
        borderRadius: 10,
        fontSize: 16,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    optionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 10,
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    checkboxLabel: {
        marginLeft: 8,
        fontSize: 16,
    },
    loginText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },
    loginButton: {
        marginTop: 20,
        backgroundColor: "#007AFF",
    },
});