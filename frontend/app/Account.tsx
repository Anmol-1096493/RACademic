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

export default function AccountScreen() {
  const [email, setEmail] = useState('');
  const [currentDisplaynaam, setCurrentDisplaynaam] = useState('');
  const [newDisplaynaam, setNewDisplaynaam] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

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
                  <View style={styles.profilePicture}>
                    <View style={styles.avatar}>
                        <Image
                            source={require("../assets/images/profile.png")}
                            style={styles.avatarImage}
                        />
                    </View>
                    <Text style={styles.title}>{currentDisplaynaam}</Text>
                    <Text style={styles.subtitle}>{email}</Text>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.label}>Huidige naam</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        value={currentDisplaynaam}
                        onChangeText={setCurrentDisplaynaam}
                        returnKeyType="next"
                    />

                    <Text style={styles.label}>Nieuwe displaynaam</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        value={newDisplaynaam}
                        onChangeText={setNewDisplaynaam}
                        returnKeyType="next"
                    />

                    <Text style={styles.label}>Huidig wachtwoord</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
                        value={currentPassword}
                        onChangeText={setCurrentPassword}
                        returnKeyType="next"
                    />

                    <Text style={styles.label}>Nieuw wachtwoord</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Vul in (optioneel)"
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