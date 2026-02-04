import React from "react";
import { FlatList, Text, View } from "react-native";

const ListData = () => {
  const fruits = ["apple", "banana", "mango"];
  return (
    <View>
      <FlatList
        data={fruits}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Text>{ item}</Text>}
      />
    </View>
  );
};

export default ListData;
