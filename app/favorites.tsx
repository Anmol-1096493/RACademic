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

        <ScrollView>
        {favorieten.map((item) => (
          <View key={item.id} style={styles.post}>
            <Text style={styles.postTitel}>{item.titel}</Text>
            <Text style={styles.postInfo}>Door: {item.gebruiker}</Text>
            <Text style={styles.postInfo}>Tijd: {item.tijd}</Text>
            <Text style={styles.postBeschrijving}>{item.beschrijving}</Text>
          </View>
        ))}
        </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "red",
    padding: 24,
  },

    titel: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  post: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },

    postTitel: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },

  postInfo: {
    fontSize: 14,
    color: "gray",
  },

  postBeschrijving: {
    marginTop: 10,
    fontSize: 14,
  },
});