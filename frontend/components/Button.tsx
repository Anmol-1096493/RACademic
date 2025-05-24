import React from 'react';
import {Text, Pressable, StyleSheet, View} from 'react-native';
import {Feather} from "@expo/vector-icons";

type BasicButtonProps = {
    text: string;
    iconName?: keyof typeof Feather.glyphMap;
    onPress?: () => void;
    containerStyle?: object;
    accessibilityLabel?: string;
    accessibilityHint?: string;
};

export default function BasicButton({
                                        text,
                                        iconName,
                                        onPress = () => console.log("button pressed"),
                                        containerStyle = {},
                                        accessibilityLabel,
                                        accessibilityHint,
                                    }: BasicButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityHint={accessibilityHint}
            style={({pressed}) => [
                styles.base,
                pressed && styles.pressed,
                containerStyle,
            ]}
        >
            <View style={styles.content}>
                {iconName && (
                    <Feather name={iconName} size={18} color="white" style={{marginRight: 8}}/>
                )}
                <Text style={styles.label}>{text}</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    base: {
        backgroundColor: "#d3104c",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 15,
        shadowColor: "#000",
        shadowOffset: {width: 3, height: 5},
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    pressed: {
        opacity: 0.8,
    },
    label: {
        color: "white",
        fontWeight: "600",
        fontSize: 16,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
    },
});