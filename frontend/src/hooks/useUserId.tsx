import { useState, useEffect } from "react";
import { Platform, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL } from "@/src/constants";

export function useUserId() {
  const [userId, setUserId] = useState(null);

      useEffect(() => {
        (async () => {
            try {
                let token;
                if (Platform.OS === 'web') {
                    token = localStorage.getItem("accessToken");
                } else {
                    token = await AsyncStorage.getItem("accessToken");
                }
                if (!token) {
                    Alert.alert('Geen token', 'Log opnieuw in.');
                    return;
                }
                const response = await fetch(`${BASE_URL}/me`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                });
                if (!response.ok) {
                    Alert.alert('Ongeldige gebruiker', 'Log (opnieuw) in.');
                    return;
                }
                const data = await response.json();
                setUserId(data.id);
            } catch (error) {
                Alert.alert('Fout', 'Kan gebruiker niet ophalen.');
            }
        })();
    }, []);

  return userId;
}