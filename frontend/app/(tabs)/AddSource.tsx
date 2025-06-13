import React, {useState, useEffect} from "react";
import {
    View,
    TextInput,
    ScrollView,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Alert,
    Platform
} from "react-native";
import {Feather} from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import {Picker} from '@react-native-picker/picker';
import {useNavigation} from '@react-navigation/native';
import BasicButton from "@/components/Button";
import {BASE_URL} from "@/src/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AddSourceScreen() {
    const navigation = useNavigation();
    const [userId, setUserId] = useState(null)
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const isWeb = Platform.OS === 'web';

    //Afbeelding kiezen
    const [image, setImage] = useState<string | null>(null);
    const deleteImage = isWeb ? () => {
        }
        : () => {
            setImage(null);
        };

    const pickImage = isWeb ? () => {
        }
        : async () => {
            let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                quality: 1,
                aspect: [16, 9],
                allowsEditing: true,
            });

            if (!result.canceled) {
                setImage(result.assets[0].uri)
            }
        };

//Tags
    const [tags, setTags] = useState<{ id: number; name: string }[]>([]);
    const [selectId, setSelectId] = useState<number[]>([]);
// Bijhouden van tag selectie
    const tagPress = (tagId: number) => {
        if (selectId.includes(tagId)) {
            setSelectId(prev => prev.filter(t => t !== tagId));
        } else {
            setSelectId(prev => [...prev, tagId]);
        }
    };
// Tags renderen
    const renderTag = (tag: { id: number; name: string }) => {
        const isSelected = selectId.includes(tag.id);
        return (
            <TouchableOpacity
                key={tag.id}
                onPress={() => tagPress(tag.id)}
                style={[
                    styles.tag,
                    isSelected && styles.tagSelected,
                ]}
            >
                <Text style={isSelected ? styles.tagTextSelected : styles.tagText}>
                    {tag.name}
                </Text>
            </TouchableOpacity>
        );
    }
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

// Tags laden
    useEffect(() => {
        (async () => {
            const response = await fetch(`${BASE_URL}/tags`);
            if (!response.ok) {
                Alert.alert("Fout bij laden tags", `HTTP ${response.status}`);
                return;
            }
            const data = await response.json();
            setTags(data);
        })();
    }, []);

// URL en ISBN
    const [url, setUrl] = useState('');
    const [showUrl, setShowUrl] = useState(false);
    const addUrl = () => {
        setShowUrl(prev => !prev);
    };
    const [type, setType] = useState('');
    const [showIsbn, setShowIsbn] = useState(false);
    const [isbn, setIsbn] = useState('');
    const resetForm = () => {
        setTitle('');
        setDescription('');
        setType('');
        setShowUrl(false);
        setUrl('');
        setShowIsbn(false);
        setIsbn('');
        setSelectId([]);
        setImage(null);
    }

    const onSubmit = async () => {
        if (!userId) {
            return Alert.alert('Gebruiker onbekend', 'Log eerst (opnieuw) in.')
        }
        if (!title.trim()) {
            return Alert.alert('Titel ontbreekt', 'Vul een titel in.');
        }
        if (!type) {
            return Alert.alert('Type ontbreekt', 'Selecteer een type.');
        }
        if (showUrl && !url.trim()) {
            return Alert.alert('URL ontbreekt', 'Vul een URL in.');
        }
        if (showIsbn && !isbn.trim()) {
            return Alert.alert('ISBN ontbreekt', 'Vul een ISBN in.');
        }

        let image_uri = null;
        if (image) {
            image_uri = await FileSystem.readAsStringAsync(image, {
                encoding: "base64",
            });
        }
        const payload: any = {
            titel: title,
            type,
            beschrijving: description,
            tags: selectId,
            afbeelding: image_uri,
            userId: userId
        };
        if (showUrl) {
            payload.url = url
        }
        if (showIsbn) {
            payload.isbn = isbn
        }
        try {
            let token;
            if (Platform.OS === 'web') {
                token = localStorage.getItem("accessToken");
            } else {
                token = await AsyncStorage.getItem("accessToken");
            }
            const response = await fetch(`${BASE_URL}/add-source`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload),
            });
            if (!response.ok) {
                Alert.alert('Fout bij toevoegen bron', `HTTP ${response.status}`);
            } else {
                resetForm();
                Alert.alert('Gelukt!', 'De bron is toegevoegd.', [
                    {text: 'OK', onPress: () => navigation.goBack()},
                ])
            }
        } catch (error: any) {
            Alert.alert('Fout bij toevoegen bron', error.message ?? 'Onbekende fout');
        }
    }

    return (
        <ScrollView
            style={styles.container}>
            <TouchableOpacity
                onPress={() => navigation.goBack()}>
                <Feather name="x" size={28} color="#d3104c" style={{marginTop: 40, marginLeft: 15}}/>
            </TouchableOpacity>
            <View style={styles.icons}>
                <TouchableOpacity style={{marginRight: 11}} onPress={() => {
                    setType('boek');
                    setShowIsbn(true);
                }}>
                    <Feather name="book" size={25}/>
                </TouchableOpacity>
                <TouchableOpacity style={{marginRight: 11}}
                                  onPress={() => {
                                      setType('video');
                                      setShowUrl(true);
                                      setShowIsbn(false);
                                  }}>
                    <Feather name="video" size={25}/>
                </TouchableOpacity>
                {!isWeb && (
                    <TouchableOpacity style={{marginRight: 11}} onPress={pickImage}>
                        <Feather name={"image"} size={25}/>
                    </TouchableOpacity>)}
                <TouchableOpacity onPress={() => {
                    setShowUrl(true);
                }}>
                    <Feather name="link" size={25}/>
                </TouchableOpacity>
            </View>
            <TextInput
                style={styles.titleInput}
                placeholder="Titel..."
                placeholderTextColor="#666"
                value={title}
                onChangeText={setTitle}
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
            {!isWeb && image && (
                <View style={styles.imageContainer}>
                    <Image source={{uri: image}} style={styles.image}/>
                    <TouchableOpacity style={styles.trashIconContainer} onPress={deleteImage}>
                        <Feather name="trash" size={24} color="#B41E4B"/>
                    </TouchableOpacity>
                </View>)}
            <TextInput
                style={styles.descriptionInput}
                placeholder="Beschrijving (optioneel)"
                placeholderTextColor="#666"
                multiline={true}
                value={description}
                onChangeText={setDescription}
            />
            <Picker
                selectedValue={type}
                onValueChange={itemValue => setType(itemValue)}
                mode="dialog"
                style={styles.picker}>
                <Picker.Item label="Selecteer type" value=""/>
                <Picker.Item label="Boek" value="boek"/>
                <Picker.Item label="Artikel" value="artikel"/>
                <Picker.Item label="Video" value="video"/>
                <Picker.Item label="Cursus" value="cursus"/>
            </Picker>
            <View style={styles.tagContainer}>
                <Text style={styles.tagsText}> Tags: </Text>
                <View style={styles.tagsList}>
                    {tags.map(renderTag)}
                </View>
            </View>
            <BasicButton
                text="Toevoegen"
                onPress={onSubmit}
                accessibilityLabel="bron toevoegen"
                accessibilityHint="Druk om de bron toe te voegen"
                containerStyle={{width: 200, alignSelf: 'center', marginBottom: 25}}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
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
    },
    imageContainer: {
        width: '93%',
        height: 200,
        backgroundColor: '#E0E0E0',
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 8,
        overflow: 'hidden'
    },
    placeholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#D8D8D8',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: '#888',
        fontSize: 18,
        fontWeight: 'bold',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    trashIconContainer: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "rgba(255,255,255,0.7)", // licht doorzichtige achtergrond zodat je ‘m op donkere en lichte foto's ziet
        borderRadius: 16,
        padding: 4,
    },
})