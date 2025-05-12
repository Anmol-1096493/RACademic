import React, {useState} from "react";
import {
    View,
    TextInput,
    ScrollView,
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
import {launchImageLibrary} from 'react-native-image-picker';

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
            <TouchableOpacity>
                <Feather name="x-circle" size={30} color="#B41E4B" style={{ marginTop: 40, marginLeft: 15 }}/>
            </TouchableOpacity>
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
                placeholderTextColor="#666"
            />
            <TextInput
                style={styles.descriptionInput}
                placeholder="Beschrijving (optioneel)"
                placeholderTextColor="#666"
                multiline={true}
            />
            <View style={styles.tagContainer}>
                <Text style={styles.tagsText}> Tags: </Text>
                <View style={styles.tagsList}>
                    {tags.sort().map((tag, i) => (
                        <View key={i} style={styles.tag}>
                            <Text>{tag}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFF',
    },
    titleInput: {
        fontSize: 25,
        marginLeft: 15,
        width: '93%',
    },
    icons: {
        flexDirection: 'row',
        marginTop: 35,
        marginBottom: 10,
        marginLeft: 16,
    },
    descriptionInput: {
        fontSize: 18,
        marginLeft: 15,
        width: '93%',
        textAlignVertical: "top",
        marginBottom: 10,
    },
    tagsText: {
        color: '#666',
        fontSize: 18,
        marginBottom: 13,
    },
    tagsList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    tag: {
        backgroundColor: '#F5EBDD',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginRight: 15,
        marginBottom: 8,
    },
    tagContainer: {
        borderWidth: 2,
        borderColor: 'rgb(204,192,186)',
        borderRadius: 0,
        padding: 10,
        margin: 15,
    }
})