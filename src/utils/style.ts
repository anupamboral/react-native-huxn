import { StyleSheet } from "react-native";

const styling = StyleSheet.create({
  textStyle: {
    padding: 20,
    margin: 20,
    fontSize: 20,
    color: "white",
    backgroundColor: "teal",
    textAlign: "center",
  },
  dynamicComponentStyle: {
    padding: 20,
    marginLeft: 30,
    width: "80%",
    fontSize: 20,
    backgroundColor: "white",
    textAlign: "center",

    borderRadius: 10,
    shadowColor: "#000",
    elevation: 10,
  },

  userCardStyling: {
    paddingTop: 20,

    borderRadius: 5,
    shadowColor: "#000",
    elevation: 5,
    marginHorizontal: 50,
  },
  userCardTextStyling: {
    textAlign: "center",
  },
});
export default styling;
