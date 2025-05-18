import {Link} from "expo-router";
import {
    View, TextInput, KeyboardAvoidingView,
    Text, StyleSheet, UIManager, LayoutAnimation, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import {Feather} from "@expo/vector-icons";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {BASE_URL} from "@/src/constants";
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from 'expo-router';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// wil anders niet werken op android
if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

// ik ga later nog meer vragen erbij toevoegen.
const questions = [
    { question: "Hoe verander ik mijn wachtwoord?",
    answer: "Ga naar je profiel, druk op 'account', vul je huidige en nieuwe wachtwoord in en klik op 'Bijwerken'."},
    { question: "Hoe kan ik mijn displaynaam aanpassen?",
    answer: "Ga naar je profiel, druk op 'account', vul je huidige en nieuwe displaynaam in en klik op 'Bijwerken'."},
    { question: "Ik ben mijn wachtwoord vergeten. Wat moet ik doen?",
    answer: "Neem contact op met de ondersteuning via de contactpagina om je wachtwoord te resetten."},
    { question: "Hoe voeg ik een bron toe?",
    answer: "Klik op '+' in het balk onderaan de pagina's, vul het formulier in en bevestig."},
];
export default function HelpScreen() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null); //op welke vraag wordt gedrukt .

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index); // als 2x op een vraag wordt gedrukt gaat animatie omhoog .
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F7EEDF" }}>
      <View style={styles.header}>
      </View>

      <View style={styles.profilePicture}>
        <View style={styles.avatar}>
          <Image
            source={require("../assets/images/profile.png")}
            style={styles.avatarImage}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Veelgestelde vragen</Text>

      {questions.map((item, index) => (
          <View key={index}>
            <Pressable style={styles.row} onPress={() => toggleExpand(index)}>
              <Text style={styles.question}>{item.question}</Text>
              <Ionicons name={expandedIndex === index ? "chevron-up" : "chevron-down"}
                        size={20} color="#444"
              />
            </Pressable>
            {expandedIndex === index && (
              <View style={styles.answerContainer}>
                <Text style={styles.answer}>{item.answer}</Text>
              </View>
            )}
          </View>
        ))}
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
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  profilePicture: {
    marginTop: 10,
    marginBottom: 25,
    alignItems: "center",
  },
  avatar: {
    width: 100,
    height: 100,
    backgroundColor: "#00b0eb",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
  },
  avatarImage: {
    height: 50,
    width: 50,
    resizeMode: "contain",
  },
  row: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomColor: "rgba(128,127,127,0.65)",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#004",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
    marginTop: 30,
    color: "#004",
    marginLeft: 1,
  },
  question: {
    fontSize: 17,
    color: "#232121",
    flex: 1,
    marginRight: 10,
  },
  answerContainer: {
    backgroundColor: "#F7EEDF",
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  answer: {
    fontSize: 15,
    color: "#232121",
    lineHeight: 22,
  },
});