import { Link } from "expo-router";
import { View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard } from "react-native";
import BasicButton from "@/components/Button";
import {Feather} from "@expo/vector-icons";
import React, { useState } from "react";

export default function HomeScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = (false);

    /*  BOVENSTE GEDEELTE */
  return (
    <KeyboardAvoidingView style={styles.container}
                          behavior={Platform.OS === "ios" ? "padding" : "height"}
                          keyboardVerticalOffset={60} >

    <View style={styles.topSection}>
        <Image source={require("@/images/logo.png")} style={styles.logo} />
        <Text style={styles.title}>Get started now</Text>
        <Text style={styles.subtitle}>Create an account or log in to explore our app</Text>
    </View>

    /*  LOGIN FORM */

    <View style={styles.form}>
        <View style={styles.toggleButtons}>
          <TouchableOpacity style={styles.activeTab}>
              <Text style={styles.tabText}>Log in</Text>
          </TouchableOpacity>
            <TouchableOpacity style={styles.inactiveTab}>
                <Text style={styles.tabText}>Aanmelden</Text>
            </TouchableOpacity>
        </View>

    /* EMAIL */
    <Text style={styles.label}>Email</Text>
    <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
    />

    /* WACHTWOORD */
    <Text style={styles.label}>Wachtwoord</Text>
    <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Wachtwoord"
        style={styles.input}
        secureTextEntry=
    />

    /* ONTHOUD MIJ EN WACHTWOORD VERGETEN */
    <View style={styles.options}>
        <View style={styles.checkboxContainer}>
            <CheckBox value={rememberMe} onValueChange={setRememberMe}>
                <Text style={styles.checkboxLabel}>Onthoud mij</Text>
            </CheckBox>
        </View>
        <TouchableOpacity>
            <Text style={styles.forgot}>Wachtwoord vergeten</Text>
        </TouchableOpacity>
    </View>

    /* LOGIN KNOP */
    <TouchableOpacity style={styles.button}>
        <Text style={styles.loginText}>Log in</Text>
    </TouchableOpacity>
  </View>
</KeyboardAvoidingView>
);
}

const styles = StyleSheet.create({
    container {
        flex: 1,
        backgroundColor: "#F7EEDF",
    },
    topSection {
        backgroundColor: "#B61B4A",
        paddingTop: 100,
        paddingBottom: 40,
        alignItems: "center",
    },


})
