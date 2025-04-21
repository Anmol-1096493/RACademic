import { Link } from "expo-router";
import { View, TextInput, ScrollView, KeyboardAvoidingView,
    Text, StyleSheet, TouchableWithoutFeedback, TouchableOpacity,
    Alert, Platform, Keyboard } from "react-native";
import BasicButton from "@/components/Button";
import {Feather} from "@expo/vector-icons";

export default function HomeScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = (false);


  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Welcome 👋</Text>

        {/* Link naar registreren pagina */}
        <Link href="/register" style={{ color: "blue", fontSize: 18 }}>
        Go to Register
      </Link>
    </View>
  );
}
