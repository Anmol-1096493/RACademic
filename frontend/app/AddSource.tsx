import React, {useState} from "react";
import {
    View,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Text,
    StyleSheet,
    TouchableWithoutFeedback,
    TouchableOpacity,
    AccessibilityInfo,
    Alert,
    Platform,
    Keyboard
} from "react-native";
import {Feather} from "@expo/vector-icons";

export default function AddSourceScreen() {

    return (
        <ScrollView
            style={styles.container}>
            <View style={styles.icons}>
                <TouchableOpacity style={{marginRight: 11}}>
                    <Feather name="link" size={25} color="#666"/>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Feather name="image" size={25} color="#666"/>
                </TouchableOpacity>
            </View>
            <TextInput
                style={styles.titleInput}
                placeholder="Titel..."
            />
            <TextInput
                style={styles.descriptionInput}
                placeholder="Beschrijving (optioneel)"
                multiline={true}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFF',
    },
    titleInput: {
        fontSize: 32,
        marginLeft: 15,
        color: '#666',
        width: '93%',
    },
    icons: {
        flexDirection: 'row',
        marginTop: 29,
        marginBottom: 16,
        marginLeft: 16,
    },
    descriptionInput: {
        fontSize: 20,
        marginLeft: 15,
        color: '#666',
        width: '93%',
        height: 100,
        textAlignVertical: "top"
    }
})