import React from "react";
import { Image, Text, View } from "react-native";

const ImagesComponent = () => {
  return (
    <View>
      <Text>Hello world </Text>
      {/* using image from saved images in assets folder */}
      <Image
        source={require("../assets/goku2.webp")}
        style={{ height: 200, width: 200 }}
      />
      {/* using image using image link  */}
      <Image
        source={{
          uri: "https://4kwallpapers.com/images/walls/thumbs_3t/19856.jpg",
        }}
        style={{ height: 200, width: 200 }}
      />
    </View>
  );
};

export default ImagesComponent;
