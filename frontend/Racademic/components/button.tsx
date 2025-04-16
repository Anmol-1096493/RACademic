import React from 'react';
import { Button, View, StyleSheet } from 'react-native';

const BasicButton = ({
    text,
    onPress = () => console.log("button pressed"),
    containerStyle = {},
    coloredContainerStyle = {}
}) => {
  return (
      <View style={[styles.buttonContainer, containerStyle]}>
      <View style={[styles.coloredContainer, coloredContainerStyle]}>
        <Button
          title={text}
          color='white'
          onPress={onPress}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    margin: 20,
    alignItems: 'center'
  },
  coloredContainer: {
    backgroundColor: '#003340',
    padding: 10,
    borderRadius: 8,
  }
})

export default BasicButton;