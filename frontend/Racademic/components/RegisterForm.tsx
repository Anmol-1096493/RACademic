import React, {useState} from "react";
import {
    View,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Text,
    Alert,
    StyleSheet,
    Platform,
    TouchableWithoutFeedback,
    Keyboard
} from "react-native";
import BasicButton from "@/components/button";

export default function RegisterForm() {
    const [displaynaam] = useState("");
    const placeholderColor = "#888";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const validateEmail = (value: string) =>
        /^\S+@hr\.nl$/i.test(value.trim()); // e-mailadres moet eindigen met @hr.nl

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
        if (password !== confirmPassword) {
            Alert.alert("Wachtwoorden komen niet overeen")
        }
        Alert.alert("Success", "je bent nu geregistreerd!");

        // Na een succesvolle submit worden de velden gereset.
        setEmail("");
        setPassword("");
        setConfirmPassword("");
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
                        onChangeText={setEmail}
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
                    <TextInput
                        placeholder="Wachtwoord"
                        placeholderTextColor={placeholderColor}
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                        style={styles.input}
                    />
                    <Text>Bevestig wachtwoord</Text>
                    <TextInput
                        placeholder="Bevestig wachtwoord"
                        placeholderTextColor={placeholderColor}
                        secureTextEntry
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        style={styles.input}
                    />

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
    }
})