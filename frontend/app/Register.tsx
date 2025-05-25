import React, {useState} from "react";
import {
    View,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Text,
    StyleSheet,
    TouchableWithoutFeedback,
    TouchableOpacity,
    AccessibilityInfo,
    Alert,
    Platform,
    Keyboard
} from "react-native";
import BasicButton from "@/components/Button";
import {Feather} from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import { BASE_URL } from "@/src/constants";

export default function Register() {
    // Formulier state
    const [displaynaam, setDisplaynaam] = useState("");
    const placeholderColor = "#888";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isCurrentUserAdmin, setIsCurrentUserAdmin] = useState(false);
    useEffect(() => {
    const checkAdmin = async () => {
        const rol = await AsyncStorage.getItem("userRole");
        setIsCurrentUserAdmin(rol === "admin");
    };
    checkAdmin();
    }, []);

    const [maakAdminAan, setMaakAdminAan] = useState(false);

    // Wachtwoord oog-icon en state
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const PasswordVisibility = () => setShowPassword(prev => !prev);
    const ConfirmVisibility = () => setShowConfirmPassword(prev => !prev)
    const [upper, setUpper] = useState(false);
    const [lower, setLower] = useState(false);
    const [number, setNumber] = useState(false);
    const [special, setSpecial] = useState(false);
    const feedbackVisible = !(upper && lower && number && special);
    const onPasswordChange = (text: string) => {
        const upper = /[A-Z]/.test(text);
        const lower = /[a-z]/.test(text);
        const number = /\d/.test(text);
        const special = /[!@#$%^&*(),.?":{}|<>~+=]/.test(text); //alle speciale karakters die gebruikt mogen worden

        setPassword(text);
        setUpper(/[A-Z]/.test(text));
        setLower(/[a-z]/.test(text));
        setNumber(/\d/.test(text));
        setSpecial(/[!@#$%^&*(),.?":{}|<>~+=]/.test(text));

        const unmet: string[] = [];
        if (!upper) unmet.push('één hoofdletter');
        if (!lower) unmet.push('één kleine letter');
        if (!number) unmet.push('één cijfer');
        if (!special) unmet.push('één speciaal teken');

        const announcement = unmet.length > 0
            ? `Nog nodig: ${unmet.join(', ')}` : 'Wachtwoord voldoet aan alle eisen';
        AccessibilityInfo.announceForAccessibility(announcement);
    }

    // e-mailadres moet eindigen met @hr.nl
    const validateEmail = (value: string) =>
        /^\S+@hr\.nl$/i.test(value.trim());

    // Na een succesvolle submit worden de velden gereset.
    const resetForm = () => {
        setDisplaynaam("")
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setUpper(false);
        setLower(false);
        setNumber(false);
        setSpecial(false);
    }

    // Na het klikken op submit wordt er gecontroleerd op onderstaande.
    const onSubmit = async () => {
        console.log('Sending POST to', `${BASE_URL}/register`)
        if (!displaynaam.trim() || !email || !password || !confirmPassword) {
            Alert.alert("Ontbrekende gegevens", "Profielnaam, e-mailadres en wachtwoord verplicht");
            return;
        }
        if (!validateEmail(email)) {
            Alert.alert("Ongeldig e-mailadres", "voorbeeld: vried@hr.nl");
            return;
        }
        if (feedbackVisible) {
            Alert.alert("Ongeldig wachtwoord", "Het wachtwoord moet voldoen aan alle eisen")
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert("Wachtwoorden komen niet overeen")
            return;
        }

        const payload = {
            email,
            wachtwoord: password,
            displaynaam,
            is_admin: maakAdminAan,
        };

        try {
            // POST request
            const response = await fetch(`${BASE_URL}/register`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload),
            });
            if (response.ok) {
                resetForm();
                Alert.alert("Gelukt", "Registratie succesvol");
            } else {
                Alert.alert("Fout", "Registratie mislukt");
            }
        } catch (error: any) {
            Alert.alert("Fout", error.message ?? "Onbekende fout");
        }
    };

        return (
            <KeyboardAvoidingView
                style={styles.container}
            >
                {Platform.OS === 'web' ? (
                    <ScrollView
                        contentContainerStyle={styles.wrapper}
                        keyboardShouldPersistTaps="always" //Toetsenbord gaat weg als je klikt op een ander element
                    >
                        <Text accessibilityRole="header">Profielnaam</Text>
                        <TextInput
                            placeholder="Profielnaam"
                            placeholderTextColor={placeholderColor}
                            autoCapitalize="none"
                            autoFocus
                            value={displaynaam}
                            onChangeText={setDisplaynaam}
                            style={styles.input}
                            accessibilityLabel="Profielnaam invulveld"
                            accessibilityHint="Voer hier je profielnaam in"
                            returnKeyType="next"
                        />

                        <Text accessibilityRole="header">E-mailadres</Text>
                        <TextInput
                            placeholder="E-mailadres"
                            placeholderTextColor={placeholderColor}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            value={email}
                            onChangeText={setEmail}
                            style={styles.input}
                            accessibilityLabel="E-mailadres invulveld"
                            accessibilityHint="Voer hier je HR e-mail in"
                            returnKeyType="next"
                        />

                        <Text accessibilityRole="header">Wachtwoord</Text>
                        <View style={styles.passwordContainer}>
                            <TextInput
                                placeholder="Wachtwoord"
                                placeholderTextColor={placeholderColor}
                                secureTextEntry={!showPassword}
                                value={password}
                                onChangeText={onPasswordChange}
                                style={styles.passwordInput}
                                accessibilityLabel="Wachtwoord invulveld"
                                accessibilityHint="Voer je wachtwoord in"
                                returnKeyType="next"
                            />
                            <TouchableOpacity
                                onPress={PasswordVisibility}
                                accessibilityRole="button"
                                accessibilityLabel={showPassword ? "Verberg wachtwoord" : "Toon wachtwoord"}
                            >
                                <Feather
                                    name={showPassword ? "eye" : "eye-off"}
                                    size={20}
                                    color="#888"
                                    style={styles.eyeIcon}
                                />
                            </TouchableOpacity>
                        </View>
                        {feedbackVisible ? (
                            <View
                                style={styles.feedbackContainer}
                                accessibilityLiveRegion="polite"
                            >
                                <Text style={lower ? styles.ok : styles.notOk}>• Één kleine letter</Text>
                                <Text style={upper ? styles.ok : styles.notOk}>• Één hoofdletter</Text>
                                <Text style={number ? styles.ok : styles.notOk}>• Één getal</Text>
                                <Text style={special ? styles.ok : styles.notOk}>• Één speciaal karakter</Text>
                            </View>
                        ) : (<View style={{height: 11}}/>)}

                        <Text accessibilityRole="header">Bevestig wachtwoord</Text>
                        <View style={styles.passwordContainer}>
                            <TextInput
                                placeholder="Bevestig wachtwoord"
                                placeholderTextColor={placeholderColor}
                                secureTextEntry={!showConfirmPassword}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                style={styles.passwordInput}
                                accessibilityLabel="Bevestig wachtwoord invulveld"
                                accessibilityHint="Voer je wachtwoord opnieuw in"
                                returnKeyType="done"
                            />
                            <TouchableOpacity
                                onPress={ConfirmVisibility}
                                accessibilityRole="button"
                                accessibilityLabel={showConfirmPassword ? "Verberg wachtwoord" : "Toon wachtwoord"}>
                                <Feather
                                    name={showConfirmPassword ? "eye" : "eye-off"}
                                    size={20}
                                    color="#888"
                                    style={styles.eyeIcon}
                                />
                            </TouchableOpacity>
                        </View>
                        {isCurrentUserAdmin && (
                            <View style={{ marginVertical: 16 }}>
                                <Text>Admin aanmaken?</Text>
                                <TouchableOpacity
                                    onPress={() => setMaakAdminAan(!maakAdminAan)}
                                    style={{
                                        marginTop: 8,
                                        padding: 10,
                                        borderWidth: 1,
                                        borderColor: "#888",
                                        backgroundColor: maakAdminAan ? "#4CAF50" : "#f0f0f0",
                                        borderRadius: 6,
                                    }}
                                >
                                    <Text style={{ textAlign: "center", color: maakAdminAan ? "#fff" : "#000" }}>
                                        {maakAdminAan ? "Ja, maak admin" : "Nee"}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        <BasicButton
                            text="Aanmelden"
                            onPress={onSubmit}
                            accessibilityLabel="Registreer jezelf"
                            accessibilityHint="Druk om je registratie af te ronden"/>
                    </ScrollView>) : (
                    <TouchableWithoutFeedback
                        onPress={Keyboard.dismiss} //Toetsenbord gaat weg als je buiten inputveld klikt
                        accessible={false}
                    >
                        <ScrollView
                            contentContainerStyle={styles.wrapper}
                            keyboardShouldPersistTaps="handled"
                        >
                            <Text accessibilityRole="header">Profielnaam</Text>
                            <TextInput
                                placeholder="Profielnaam"
                                placeholderTextColor={placeholderColor}
                                autoCapitalize="none"
                                autoFocus
                                value={displaynaam}
                                onChangeText={setDisplaynaam}
                                style={styles.input}
                                accessibilityLabel="Profielnaam invulveld"
                                accessibilityHint="Voer hier je profielnaam in"
                                returnKeyType="next"
                            />

                            <Text accessibilityRole="header">E-mailadres</Text>
                            <TextInput
                                placeholder="E-mailadres"
                                placeholderTextColor={placeholderColor}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                value={email}
                                onChangeText={setEmail}
                                style={styles.input}
                                accessibilityLabel="E-mailadres invulveld"
                                accessibilityHint="Voer hier je HR e-mail in"
                                returnKeyType="next"
                            />

                            <Text accessibilityRole="header">Wachtwoord</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    placeholder="Wachtwoord"
                                    placeholderTextColor={placeholderColor}
                                    secureTextEntry={!showPassword}
                                    value={password}
                                    onChangeText={onPasswordChange}
                                    style={styles.passwordInput}
                                    accessibilityLabel="Wachtwoord invulveld"
                                    accessibilityHint="Voer je wachtwoord in"
                                    returnKeyType="next"
                                />
                                <TouchableOpacity
                                    onPress={PasswordVisibility}
                                    accessibilityRole="button"
                                    accessibilityLabel={showPassword ? "Verberg wachtwoord" : "Toon wachtwoord"}
                                >
                                    <Feather
                                        name={showPassword ? "eye" : "eye-off"}
                                        size={20}
                                        color="#888"
                                        style={styles.eyeIcon}
                                    />
                                </TouchableOpacity>
                            </View>
                            {feedbackVisible ? (
                                <View
                                    style={styles.feedbackContainer}
                                    accessibilityLiveRegion="polite"
                                >
                                    <Text style={lower ? styles.ok : styles.notOk}>• Één kleine letter</Text>
                                    <Text style={upper ? styles.ok : styles.notOk}>• Één hoofdletter</Text>
                                    <Text style={number ? styles.ok : styles.notOk}>• Één getal</Text>
                                    <Text style={special ? styles.ok : styles.notOk}>• Één speciaal karakter</Text>
                                </View>
                            ) : (<View style={{height: 11}}/>)}

                            <Text accessibilityRole="header">Bevestig wachtwoord</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    placeholder="Bevestig wachtwoord"
                                    placeholderTextColor={placeholderColor}
                                    secureTextEntry={!showConfirmPassword}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    style={styles.passwordInput}
                                    accessibilityLabel="Bevestig wachtwoord invulveld"
                                    accessibilityHint="Voer je wachtwoord opnieuw in"
                                    returnKeyType="done"
                                />
                                <TouchableOpacity
                                    onPress={ConfirmVisibility}
                                    accessibilityRole="button"
                                    accessibilityLabel={showConfirmPassword ? "Verberg wachtwoord" : "Toon wachtwoord"}>
                                    <Feather
                                        name={showConfirmPassword ? "eye" : "eye-off"}
                                        size={20}
                                        color="#888"
                                        style={styles.eyeIcon}
                                    />
                                </TouchableOpacity>
                            </View>
                            <BasicButton
                                text="Aanmelden"
                                onPress={onSubmit}
                                accessibilityLabel="Registreer jezelf"
                                accessibilityHint="Druk om je registratie af te ronden"/>
                        </ScrollView>
                    </TouchableWithoutFeedback>)}
            </KeyboardAvoidingView>
        );
    }

// Styling van de inputvelden en pagina
    const styles = StyleSheet.create({
        wrapper: {
            flexGrow: 1,
            padding: 24,
            gap: 6,
            justifyContent: "center",
              shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 2,
        },
        input: {
            backgroundColor: "white",
            borderColor: "gray",
            borderWidth: 0,
            padding: 12,
            borderRadius: 6,
            marginBottom: 16,
              shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 2,
        },
        container: {
            flex: 1,
        },
        passwordContainer: {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "white",
            borderRadius: 6,
            paddingHorizontal: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 2,
        },
        passwordInput: {
            flex: 1,
            paddingVertical: 12,
        },
        eyeIcon: {
            padding: 8,
        },
        feedbackContainer: {
            flexDirection: "row",
            flexWrap: "wrap",
        },
        ok: {
            color: "green",
            fontSize: 12,
            width: "50%",
        },
        notOk: {
            color: "red",
            fontSize: 12,
            width: "50%",
        },
    })