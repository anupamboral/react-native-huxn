import React from "react";
import { Text, View } from "react-native";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  return (
    <View>
      <Text>ParentComponent</Text>
      <ChildComponent name="anupam" age={22} hobbies={["singing ", "coding"]} />
    </View>
  );
};

export default ParentComponent;
