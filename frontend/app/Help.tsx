import {Link} from "expo-router";
import {
    View, TextInput, KeyboardAvoidingView,
    Text, StyleSheet, UIManager, LayoutAnimation, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
    { question: "Hoe worden gedeelde bronnen gecontroleerd?",
    answer: "Gedeelde bronnen worden beoordeeld door een admin. Ongepaste bronnen kunnen worden verwijderd en gebruikers kunnen worden geblokkeerd bij misbruik."},
    { question: "Hoe voeg ik een bron toe?",
    answer: "Klik op '+' in het balk onderaan de pagina's, vul het formulier in en bevestig."},
    { question: "Hoe voeg ik een bron toe aan mijn favorieten?",
      answer: "Druk op het harticoon bij een bron om deze toe te voegen aan je favorieten. Je vindt je favorieten via het tabblad ‘Favorieten’."},

];
export default function HelpScreen() {
  const navigation = useNavigation();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null); //op welke vraag wordt gedrukt .

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index); // als 2x op een vraag wordt gedrukt gaat animatie omhoog .
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: "#F7EEDF" }}>
      <View style={styles.header}>
      </View>

      <View style={styles.profilePicture}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#004" />
          </Pressable>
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
      <Text style={styles.subtitle}>Ondersteuning nodig?</Text>

        <View style={styles.support}>
          <Text style={styles.supportText}>
            Heb je problemen met inloggen, het opslaan van gegevens of andere technische zaken? We helpen je graag verder.
          </Text>
          <Link href="/Contact" style={styles.contactLink}>
            Ga naar de contactpagina →
          </Link>
        </View>
      </ScrollView>
    </View>
    </GestureHandlerRootView>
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
    position: "relative",
  },
  profilePicture: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: "center",
  },
  avatar: {
    width: 100,
    height: 100,
    backgroundColor: "#00b0eb",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    position: 'relative',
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
    borderBottomColor: "rgba(121,121,121,0.65)",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 3,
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
  backButton: {
    position: 'absolute',
    left: 10,
    top: 20,
    zIndex: 1,
    padding: 10,
  },
  answer: {
    fontSize: 15,
    color: "#232121",
    lineHeight: 22,
  },
  support: {
    backgroundColor: "#ffffff",
    padding: 15,
    marginTop: 10,
    marginBottom: 50,
    borderRadius: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  supportText: {
    fontSize: 16,
    color: "#232121",
    marginBottom: 10,
  },
  contactLink: {
    fontSize: 16,
    color: "#00b0eb",
    textDecorationLine: "underline",
  },
});