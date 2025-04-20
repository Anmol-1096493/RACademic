import {Link} from "expo-router";
import {View, Text} from "react-native";

export default function HomeScreen() {
    return (
        <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
            <Text style={{fontSize: 24, marginBottom: 16}}>Welcome 👋</Text>

            {/* Link naar registreren pagina */}
            <Link href="/Register" style={{color: "blue", fontSize: 18}}>
                Go to Register
            </Link>
            <Link href="/Favorites" style={{color: "blue", fontSize: 18}}>
                Go to Favorites
            </Link>
        </View>
    );
}
