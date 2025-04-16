import { Text, View, StyleSheet, Image, Button, TextInput, ScrollView } from "react-native";
import React, { useState } from "react";
import BasicButton from "@/components/button";

const clickAmount = 0;

export default function Index() {
  const [clickAmount, setClickAmount] = useState(0);

  return (
    <View style={styles.container}>
        <Text style={{ fontSize: 50, fontWeight: 'bold', color: 'white', marginBottom: 50}}>Login</Text>
        <Text style={{ fontSize: 25, fontWeight: 'bold', color: 'white', marginBottom: 20}}>Owned amount of ducks {clickAmount}</Text>
        <View style={{ width: 400, height: 100, backgroundColor:'white'}}>
        <BasicButton text='Press me' onPress={() => setClickAmount (clickAmount + 1) } coloredContainerStyle={{ backgroundColor: 'pink' }} />
        <TextInput style={{ marginLeft: 30, marginRight: 30, padding: 8, backgroundColor: 'lightgray'}} />
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "darkred",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    }

})