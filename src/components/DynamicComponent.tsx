import React from "react";
import { Text, View } from "react-native";
import styling from "../utils/style";

const DynamicComponent = () => {
  const userName = "Anupam";
  const multiply = (a: number, b: number) => a * b;
  let me = { name: "anupam", age: 22 };
  return (
    <View style={styling.dynamicComponentStyle}>
      <Text style={{ color: "red" }}>My name is {userName}</Text>
      <Text>8 * 5 = {multiply(8, 5)}</Text>
      <Text>
        {me.name} is {me.age} years old
      </Text>
    </View>
  );
};

export default DynamicComponent;
