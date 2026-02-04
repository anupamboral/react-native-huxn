import React from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";

export default function CarComponent() {
  const carName = "Lamborghini";
  const carPrice = "$ 2000000";
  const carImageHeight = 300;
  const carImageWidth = 300;
  const carDesCription = "A high speed super car with turbo engine";
  const carRatings = "10⭐";

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://i.pinimg.com/736x/cb/6e/fc/cb6efca624cfb9811f71be5dfd33dc5d.jpg",
        }}
        style={{
          height: carImageHeight,
          width: carImageWidth,
          marginLeft: 40,
          borderRadius: 30,
        }}
      />
      <Text style={styles.heading}>{carName}</Text>
      <Text style={{ paddingVertical: 10, paddingHorizontal: 40 }}>
        Rating:-{carRatings}
      </Text>
      <Text style={{ paddingVertical: 10, paddingHorizontal: 40 }}>
        Description:-{carDesCription}
      </Text>
      <Text style={styles.price}> {carPrice}</Text>
      <View style={styles.button}>
        <Button title="Add to cart" color="pink" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 10,
    shadowColor: "#000",
    elevation: 10,
    paddingVertical: 30,
  },
  button: {
    marginHorizontal: 35,
  },
  price: {
    backgroundColor: "#000",
    color: "white",
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: 100,
    height: 40,
    borderRadius: 30,
    marginHorizontal: 30,
    marginVertical: 10,
  },
  heading: {
    paddingVertical: 10,
    paddingHorizontal: 40,
    fontWeight: "bold",
    fontSize: 20,
  },
});
