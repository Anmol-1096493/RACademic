import React, {useState} from "react";
import {
    View,
    TextInput,
    ScrollView,
    Text,
    StyleSheet,
    TouchableOpacity,
    AccessibilityInfo,
    Alert
} from "react-native";
import {Feather} from "@expo/vector-icons";
import {launchImageLibrary} from 'react-native-image-picker';
import {Picker} from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import BasicButton from "@/components/Button";
import {BASE_URL} from "@/src/constants";

export default function AddSourceScreen() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState<string[]>([
        'Linux', 'Python', 'CSS', 'React',
        'React Native', 'HTML', 'Flask',
        'SQLite', 'PostgreSQL', 'Jinja',
        'Javascript', 'TypeScript', 'Node.js',
        'Express', 'Django', 'Git', 'Docker',
        'AWS', 'C', 'C++', 'Java', 'C#', 'PHP',
        'Ruby', 'Swift', 'Kotlin', 'Rust'
    ]);

    const [select, setSelect] = useState<string[]>([]);
    const tagPress = (tag: string) => {
        if (select.includes(tag)) {
            setSelect(prev => prev.filter(t => t !== tag));
        } else {
            setSelect(prev => [...prev, tag]);
        }
    };

    const [url, setUrl] = useState('');
    const [showUrl, setShowUrl] = useState(false);
    const addUrl = () => {
        setShowUrl(prev => !prev);
    };
    const [type, setType] = useState('');
    const [showIsbn, setShowIsbn] = useState(false);
    const [isbn, setIsbn] = useState('');
    const navigation = useNavigation();

    const renderTag = (tag: string) => {
        const isSelected = select.includes(tag);
        return (
            <TouchableOpacity
                key={tag}
                onPress={() => tagPress(tag)}
                style={[
                    styles.tag,
                    isSelected && styles.tagSelected,
                ]}
            >
                <Text style={isSelected ? styles.tagTextSelected : styles.tagText}>
                    {tag}
                </Text>
            </TouchableOpacity>
        );
    }

    const onSubmit = async () => {

    }

    return (
        <ScrollView
            style={styles.container}>
            <TouchableOpacity
            onPress={() => navigation.goBack()}>
                <Feather name="x-circle" size={30} color="#d3104c" style={{marginTop: 40, marginLeft: 15}}/>
            </TouchableOpacity>
            <View style={styles.icons}>
                <TouchableOpacity style={{marginRight: 11}} onPress={() => {
                    setType('boek');
                    setShowUrl(false);
                    setShowIsbn(true);
                }}>
                    <Feather name="book" size={25}/>
                </TouchableOpacity>
                <TouchableOpacity style={{marginRight: 11}}
                                  onPress={() => {
                                      setType('video');
                                      addUrl();
                                      setShowUrl(true);
                                      setShowIsbn(false);
                                  }}>
                    <Feather name="video" size={25}/>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                    setShowUrl(true);
                    setShowIsbn(false);
                }}>
                    <Feather name="link" size={25}/>
                </TouchableOpacity>
            </View>
            <TextInput
                style={styles.titleInput}
                placeholder="Titel..."
                placeholderTextColor="#666"
            />

            {showUrl && (
                <View style={styles.urlTabel}>
                    <Text style={styles.urlText}>Link URL:</Text>
                    <TextInput
                        style={styles.urlInput}
                        placeholder="https://www.voorbeeld.nl"
                        placeholderTextColor="#666"
                        value={url}
                        onChangeText={setUrl}/>
                    <TouchableOpacity
                        onPress={() => setShowUrl(false)}
                        accessibilityLabel="Sluit URL veld"
                    >
                        <Feather name="x" size={22} color="#666" style={{padding: 10}}/>
                    </TouchableOpacity>
                </View>
            )}
            {showIsbn && (
                <View style={styles.urlTabel}>
                    <Text style={styles.urlText}>ISBN:</Text>
                    <TextInput
                        style={styles.urlInput}
                        placeholder="123-45-789-1234-5"
                        placeholderTextColor="#666"
                        value={isbn}
                        onChangeText={setIsbn}/>
                    <TouchableOpacity
                        onPress={() => setShowIsbn(false)}
                        accessibilityLabel="Sluit ISBN veld"
                    >
                        <Feather name="x" size={22} color="#666" style={{padding: 10}}/>
                    </TouchableOpacity>
                </View>
            )}

            <TextInput
                style={styles.descriptionInput}
                placeholder="Beschrijving (optioneel)"
                placeholderTextColor="#666"
                multiline={true}
            />
            <Picker
                selectedValue={type}
                onValueChange={itemValue => setType(itemValue)}
                mode="dialog"
                style={styles.picker}>
                <Picker.Item label="Boek" value="boek"/>
                <Picker.Item label="Artikel" value="artikel"/>
                <Picker.Item label="Video" value="video"/>
                <Picker.Item label="Cursus" value="cursus"/>
            </Picker>
            <View style={styles.tagContainer}>
                <Text style={styles.tagsText}> Tags: </Text>
                <View style={styles.tagsList}>
                    {[...tags]
                        .sort()
                        .map(renderTag)}
                </View>
            </View>
            <BasicButton
                text="Toevoegen"
                onPress={onSubmit}
                accessibilityLabel="bron toevoegen"
                accessibilityHint="Druk om de bron toe te voegen"
                containerStyle={{ width: 200, alignSelf: 'center', marginBottom: 25}}
            />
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
        fontWeight: 'bold'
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
        borderWidth: 1,
        borderColor: 'rgb(204,192,186)',
        borderRadius: 0,
        padding: 10,
        margin: 15,
    },
    tagSelected: {
        backgroundColor: '#B41E4B',
    },
    tagText: {
        color: '#333',
    },
    tagTextSelected: {
        color: '#FFF',
    },
    urlText: {
        marginLeft: 19,
        color: '#666',
        fontSize: 18
    },
    urlInput: {
        flex: 1,
        flexShrink: 1,
        fontSize: 18,
    },
    urlTabel: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    picker: {
        width: '50%',
        marginLeft: 15,
        backgroundColor: '#F5EBDD',
    }
})