import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

export default function BasicButton ({
    text,
    onPress = () => console.log("button pressed"),
    containerStyle = {},
}) {
  return (
      <Pressable
          onPress={onPress}
          style={({ pressed }) => [
              styles.base,
              pressed && styles.pressed,
              containerStyle,
              ]}
          >
          <Text style={styles.label}>{text}</Text>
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
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});