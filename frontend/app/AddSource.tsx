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

export default function AddSourceScreen() {

    return (
        <ScrollView
        style={styles.container}>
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
    }
})