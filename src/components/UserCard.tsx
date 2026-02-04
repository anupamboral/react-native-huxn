import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import styling from "../utils/style";

const UserCard = () => {
  return (
    <View style={styling.userCardStyling}>
      <Image
        source={{
          uri: "https://avatars.githubusercontent.com/u/112706236",
        }}
        style={{
          marginHorizontal: 40,
          height: 200,
          width: 200,
          borderRadius: 100,
          overflow: "hidden",
          marginBottom: 20,
        }}
      />

      <Text
        style={[
          {
            marginHorizontal: 40,
            marginBottom: 20,
            fontWeight: "bold",
          },
          styling.userCardTextStyling,
        ]}
      >
        Anupam Boral
      </Text>
      <Text
        style={[
          { marginHorizontal: 40, marginBottom: 20 },
          styling.userCardTextStyling,
        ]}
      >
        A fullstack developer from kolkata
      </Text>
      <Pressable
        style={{
          marginHorizontal: 40,
          marginBottom: 20,
          backgroundColor: "teal",
          padding: 8,
          justifyContent: "center", // Vertically centers children
          alignItems: "center", // Horizontally centers children
        }}
      >
        <Text>I am pressable!</Text>
      </Pressable>
    </View>
  );
};

export default UserCard;
