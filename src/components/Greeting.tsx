import { Button, Text, View } from "react-native";

//* View component :- in react native we use View component instead of div in react js . View is a container that supports layout with flexbox,style, some touch handling and accessibility controls.

//* Text component :- in react native we use Text component instead of p,h1-h6,span in react js . Text component is used for displaying text in react native app.

const Greet = () => {
  return (
    <View>
      <Text>Hello world from Anupam</Text>
      <Text>Hello world from Anupam</Text>
      <Text>Hello world from Anupam</Text>
      <Button
        title="Click Me"
        color="blue"
        onPress={() => alert("hello World")}
      />

      <Button
        title="Click Me"
        onPress={() => console.log("2nd button pressed")}
      ></Button>
    </View>
  );
};

export default Greet;
