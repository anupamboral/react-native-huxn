import React, { useContext } from "react";
import { Text, View } from "react-native";
import { UserContext } from "../contexts/UserContext";

const ComponentD = () => {
  //* we have pass userContext because from it we are getting the context.(see UseContext.tsx inside contexts folder)
  const context = useContext(UserContext);

  //* if context is not present , throwing error
  if (!context) {
    throw new Error("ComponentD must be used with in a UserProvider");
  }
  //* accessing user from context
  const { user, setUser } = context;
console.log(setUser)//* function
  return (
    <View>
      <Text>{ user }</Text>
    </View>
  );
};

export default ComponentD;
