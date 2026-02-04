import React from "react";
import { Text, View } from "react-native";

const InlineStylingComponent = () => {
  return (
    <View>
      <Text style={{ fontWeight: "bold" }}>Inline Styling Component</Text>
      <View
        style={{ height: 200, width: 200, backgroundColor: "red", margin: 10 }}
      />
      <View
        style={{
          height: 200,
          width: 200,
          backgroundColor: "yellow",
          margin: 10,
        }}
      />
      <View
        style={{ height: 200, width: 200, backgroundColor: "blue", margin: 10 }}
      />
      <View
        style={{
          height: 200,
          width: 200,
          backgroundColor: "green",
          margin: 10,
        }}
      />
    </View>
  );
};

export default InlineStylingComponent;
