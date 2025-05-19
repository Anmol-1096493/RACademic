import {Link} from "expo-router";
import {
    View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import { useRouter } from "expo-router";
import {BASE_URL} from "@/src/constants";
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AccountScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [currentDisplaynaam, setCurrentDisplaynaam] = useState('');
  const [newDisplaynaam, setNewDisplaynaam] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const router = useRouter();
  const placeholderColor = "#888";

  useEffect(() => {
    const fetchUserData = async () => {
      const storedEmail = await AsyncStorage.getItem('userEmail');
      const storedDisplaynaam = await AsyncStorage.getItem('userDisplayName');
      if (storedEmail) setEmail(storedEmail);
      if (storedDisplaynaam) setCurrentDisplaynaam(storedDisplaynaam);
    };
    fetchUserData();
  }, []);

  const handleUpdate = async () => {
    try {
      const response = await axios.post(`${BASE_URL}/update_account`, {
        email,
        current_displaynaam: currentDisplaynaam,
        new_displaynaam: newDisplaynaam,
        current_password: currentPassword,
        new_password: newPassword,
      });

      if (response.status === 200) {
        Alert.alert('Accountgegevens succesvol bijgewerkt.');
        if (newDisplaynaam) {
          await AsyncStorage.setItem('userDisplayName', newDisplaynaam);
          setCurrentDisplaynaam(newDisplaynaam);
          setNewDisplaynaam('');
        }
        setCurrentPassword("");
        setNewPassword('');
        router.push('/profile');
      }
    } catch (error) {
      Alert.alert('Er is iets misgegaan.');
    }
  };

  return (
      <View style={{ flex: 1,}}>
          <View style={styles.header} />
          <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={{ flex: 1 }}
              keyboardVerticalOffset={90}
          >
              <ScrollView
                  contentContainerStyle={styles.container}
                  keyboardShouldPersistTaps="handled"
              >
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
                    <Text style={styles.label}>Huidige naam</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        placeholderTextColor={placeholderColor}
                        value={currentDisplaynaam}
                        onChangeText={setCurrentDisplaynaam}
                        returnKeyType="next"
                    />

                    <Text style={styles.label}>Nieuwe displaynaam</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        placeholderTextColor={placeholderColor}
                        value={newDisplaynaam}
                        onChangeText={setNewDisplaynaam}
                        returnKeyType="next"
                    />

                    <Text style={styles.label}>Huidig wachtwoord</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        placeholderTextColor={placeholderColor}
                        value={currentPassword}
                        onChangeText={setCurrentPassword}
                        returnKeyType="next"
                    />

                    <Text style={styles.label}>Nieuw wachtwoord</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        placeholderTextColor={placeholderColor}
                        value={newPassword}
                        onChangeText={setNewPassword}
                        returnKeyType="done"
                    />
                    <BasicButton text="Bijwerken" onPress={handleUpdate} />
                  </View>
              </ScrollView>
          </KeyboardAvoidingView>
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
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#F7EEDF",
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
    borderRadius: 20,
    marginTop: 10,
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
  input: {
    fontSize: 16,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 3,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(121,121,121,0.65)',
    marginBottom: 10,
  },
});