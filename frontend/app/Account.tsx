import {Link} from "expo-router";
import {
    View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard, Linking
} from "react-native";
import BasicButton from "../components/Button";
import {Feather} from "@expo/vector-icons";
import React, {useState} from "react";
import {Image} from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import Register from './Register';
import {BASE_URL} from "@/src/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
