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
                <TouchableOpacity>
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
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFF',
    },
    titleInput: {
        fontSize: 24,
    },
    icons: {
        flexDirection: 'row',
        marginTop: 16,
        marginBottom: 16,
        justifyContent: 'space-between',
    },
})