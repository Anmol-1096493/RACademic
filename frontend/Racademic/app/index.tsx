import { Text, View, StyleSheet, Image, Button, TextInput, ScrollView } from "react-native";
import React from "react";

export default function Index() {
  return (
    <View style={styles.container}>
        <Text style={{ fontSize: 50, fontWeight: 'bold', color: 'white'}}>Login</Text>
        <View style={{ width: 400, height: 700, backgroundColor:'white'}}/>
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