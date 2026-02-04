import React from "react";
import { StyleSheet, Text, View } from "react-native";

const InternalStylingComponent = () => {
  return (
    <View>
      <Text style={styles.textStyle}>InternalStylingComponent</Text>
    </View>
  );
};

export default InternalStylingComponent;
//* we can also use other names instead of styles and textStyle
const styles = StyleSheet.create({
  textStyle: {
    margin: 20,
    padding: 20,
    backgroundColor: "teal",
    textAlign: "center",
    color: "black",
    fontSize: 20,
    borderRadius: 20,
  },
});
