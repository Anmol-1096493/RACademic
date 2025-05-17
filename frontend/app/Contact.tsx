import {Link} from "expo-router";
import {
    View, TextInput, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import {Feather} from "@expo/vector-icons";
import React, {useState, useEffect} from "react";
import {Image} from "react-native";
import {BASE_URL} from "@/src/constants";
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from 'expo-router';
import axios from 'axios';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function ContantScreen(){
    const OpenURLButton = ({url, children}: OpenURLButtonProps) => {
        const handlePress = useCallback(async () => {
            const supported = await Linking.canOpenURL(url);

            if (supported) {
                await Linking.openURL(url);
            } else {
                Alert.alert("Kan URL niet openene: ${url}`);");
            }
        } [url]);
    }