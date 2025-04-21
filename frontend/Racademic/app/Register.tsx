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
    Alert,
    Platform,
    Keyboard
} from "react-native";
import BasicButton from "@/components/Button";
import {Feather} from "@expo/vector-icons";
import {validatePassword} from "@/utils/PasswordValidation";

export default function Register() {
    // Formulier state
    const [displaynaam, setDisplaynaam] = useState("");
    const placeholderColor = "#888";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Wachtwoord oog-icon en state
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const PasswordVisibility = () => setShowPassword(prev => !prev);
    const ConfirmVisibility = () => setShowConfirmPassword(prev => !prev)
    const [upper, setUpper] = useState(false);
    const [lower, setLower] = useState(false);
    const [number, setNumber] = useState(false);
    const [special, setSpecial] = useState(false);
    const onPasswordChange = (text: string) => {
        setPassword(text);
        setUpper(/[A-Z]/.test(text));
        setLower(/[a-z]/.test(text));
        setNumber(/\d/.test(text));
        setSpecial(/[!@#$%^&*(),.?":{}|<>]/.test(text));
    }

    // e-mailadres moet eindigen met @hr.nl
    const validateEmail = (value: string) =>
        /^\S+@hr\.nl$/i.test(value.trim());

    // Na het klikken op submit wordt er gecontroleerd op onderstaande.
    const onSubmit = () => {
        if (!email || !password || !confirmPassword) {
            Alert.alert("Missende gegevens", "E-mailadres en wachtwoord nodig");
            return;
        }
        if (!validateEmail(email)) {
            Alert.alert("Ongeldig e-mailadres", "voorbeeld: vried@hr.nl");
            return;
        }
        if (!validatePassword(password)) {
            Alert.alert("Ongeldig wachtwoord", "Het wachtwoord moet bestaan uit: minimaal 1 kleine letter, 1 hoofdletter en 1 karakter")
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert("Wachtwoorden komen niet overeen")
        }
        Alert.alert("Success", "je bent nu geregistreerd!");

        // Na een succesvolle submit worden de velden gereset.
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setUpper(false);
        setLower(false);
        setNumber(false);
        setSpecial(false);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={60}
        >
            <TouchableWithoutFeedback
                onPress={Keyboard.dismiss} //Toetsenbord gaat weg als je buiten inputveld klikt
            >
                <ScrollView
                    contentContainerStyle={styles.wrapper}
                    keyboardShouldPersistTaps="handled" //Toetsenbord gaat weg als je klikt op een ander element
                >
                    <Text>Profielnaam</Text>
                    <TextInput
                        placeholder="Profielnaam"
                        placeholderTextColor={placeholderColor}
                        autoCapitalize="none"
                        value={displaynaam}
                        onChangeText={setDisplaynaam}
                        style={styles.input}
                    />
                    <Text>E-mailadres</Text>
                    <TextInput
                        placeholder="E-mailadres"
                        placeholderTextColor={placeholderColor}
                        autoCapitalize="none"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                    />
                    <Text>Wachtwoord</Text>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            placeholder="Wachtwoord"
                            placeholderTextColor={placeholderColor}
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={onPasswordChange}
                            style={styles.passwordInput}
                        />
                        <TouchableOpacity onPress={PasswordVisibility}>
                            <Feather
                                name={showPassword ? "eye" : "eye-off"}
                                size={20}
                                color="#888"
                                style={styles.eyeIcon}
                            />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.feedbackContainer}>
                        {!lower && <Text style={lower ? styles.ok : styles.notOk}>• Één kleine letter</Text>}
                        {!upper && <Text style={upper ? styles.ok : styles.notOk}>• Één hoofdletter</Text>}
                        {!number && <Text style={number ? styles.ok : styles.notOk}>• Één getal</Text>}
                        {!special && <Text style={special ? styles.ok : styles.notOk}>• Één karakter</Text>}
                    </View>
                    <Text>Bevestig wachtwoord</Text>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            placeholder="Bevestig wachtwoord"
                            placeholderTextColor={placeholderColor}
                            secureTextEntry={!showConfirmPassword}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            style={styles.passwordInput}
                        />
                        <TouchableOpacity onPress={ConfirmVisibility}>
                            <Feather
                                name={showConfirmPassword ? "eye" : "eye-off"}
                                size={20}
                                color="#888"
                                style={styles.eyeIcon}
                            />
                        </TouchableOpacity>
                    </View>
                    <BasicButton text="Aanmelden" onPress={onSubmit}/>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

// Styling van de inputvelden en pagina
const styles = StyleSheet.create({
    wrapper: {
        flexGrow: 1,
        backgroundColor: "#f7efe3",
        padding: 24,
        gap: 6,
        justifyContent: "center",
    },
    input: {
        backgroundColor: "white",
        borderColor: "gray",
        borderWidth: 0,
        padding: 12,
        borderRadius: 6,
        marginBottom: 16,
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
    },
    passwordInput: {
        flex: 1,
        paddingVertical: 12,
    },
    eyeIcon: {
        padding: 8,
    },
    feedbackContainer: {
        margin: 5,
    },
    ok: {
        color: "green",
        fontSize: 12,
    },
    notOk: {
        color: "red",
        fontSize: 12,
    },
})