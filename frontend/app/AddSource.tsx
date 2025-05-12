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
    const [tags] = useState<string[]>([
        'Linux', 'Python', 'CSS', 'React',
        'React Native', 'HTML', 'Flask',
        'SQLite', 'PostgreSQL', 'Jinja',
        'Javascript', 'TypeScript', 'Node.js',
        'Express', 'Django', 'Git', 'Docker',
        'AWS', 'C', 'C++', 'Java', 'C#', 'PHP',
        'Ruby', 'Swift', 'Kotlin', 'Rust'
    ]);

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
            <Text style={styles.tagsText}> Tags: </Text>
            <View style={styles.tagsList}>
              {tags.map((tag, i) => (
                <View key={i} style={styles.tag}>
                  <Text>{tag}</Text>
                </View>
                  ))}
            </View>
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
        textAlignVertical: "top"
    },
    tagsText: {
        color: '#666',
        fontSize: 20,
        marginLeft: 15,
        marginBottom: 13,
    },
    tagsList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginLeft: 15,
    },
    tag: {
        backgroundColor: '#F5EBDD',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginRight: 15,
        marginBottom: 8,
    },
})