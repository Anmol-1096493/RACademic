import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

type BasicButtonProps = {
    text: string;
    onPress?: () => void;
    containerStyle?: object;
    accessibilityLabel?: string;
    accessibilityHint?: string;
};

export default function BasicButton ({
    text,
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
    backgroundColor: "transparent",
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