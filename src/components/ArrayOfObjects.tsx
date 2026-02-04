import React from "react";
import { FlatList, Text, View } from "react-native";

const ArrayOfObjects = () => {
  const locations = [
    { id: 1, place: "India" },
    { id: 2, place: "Denmark" },
    { id: 3, place: "Paris" },
    { id: 4, place: "Sydney" },
  ];
  return (
    <View>
      <Text>ArrayOfObjects</Text>

      <FlatList
        data={locations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.place}</Text>}
      />
    </View>
  );
};

export default ArrayOfObjects;
