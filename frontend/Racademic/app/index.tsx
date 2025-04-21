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
    <KeyboardAvoidingView style={styles.container}
                          behavior={Platform.OS === "ios" ? "padding" : "height"}
                          keyboardVerticalOffset={60} >
    </KeyboardAvoidingView>

    <View style={styles.topSection}>
        <Image source={require("@/images/logo.png")} style={styles.logo} />
        <Text style={styles.title}>Get started now</Text>
        <Text style={styles.subtitle}>Create an account or log in to explore our app</Text>
    </View>

        {/* Link naar registreren pagina */}
        <Link href="/register" style={{ color: "blue", fontSize: 18 }}>
        Go to Register
      </Link>
    </View>
  );
}
