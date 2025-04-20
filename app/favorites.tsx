import React from "react";
import { View, Text, ScrollView, StyleSheet,  } from "react-native";

export default function FavorietenScreen() {

    const favorieten = [

  {
    id: "1",
    titel: "Hoe installeer je Linux?",
    gebruiker: "Jan Test",
    tijd: "5 minuten geleden",
    beschrijving: "Uitleg over hoe je Linux instaleert op je computer.",
  },

  {
    id: "2",
    titel: "Wat is React Native?",
    gebruiker: "Jule test",
    tijd: "10 minuten geleden",
    beschrijving: "Uitleg over wat react native is.",
  },

];

      return (
    <View style={styles.wrapper}>
      <Text style={styles.titel}>Mijn Favorieten</Text>
  );

}