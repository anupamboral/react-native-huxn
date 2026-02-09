//* what is react native?
//* React native is a framework developed by facebook(META) for building mobile applications using JavaScript and React.It allows developers to write code once and deploy it on both iOS and Android platforms,leveraging  a single codebase.
//* it was developed in 2013 by facebook
//*It uses components model.A component is a piece of UI that has it's own logic and appearance .A component can be small as a button or large as an entire screen.

//! -----------------------------------------------------------
//! installation process  (already done so next time e don't need to repeat the installation process)
//* so to code using react native, we have to install some packages, mentioned in the react native doc,"https://reactnative.dev/docs/set-up-your-environment".
//* first we need to install Chocolatey, so installation process is mention here :- "https://chocolatey.org/install"
//* first open computer's terminal in administrator mode , then run " Get-ExecutionPolicy" it should not give restricted , we got the response unrestricted which is good then we run the command "Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))"
//* but we had already installed this package , so it returned package is already installed.
//* Then we have to install Node and JDK using the command "choco install -y nodejs-lts microsoft-openjdk17", but as we had already installed node so we will just run the command : 'choco install -y microsoft-openjdk17'
//* hen we have to install android studio visiting site - "https://developer.android.com/studio"
//* after installation of android studio , we have open android studio and go to "more options" then "SDK manager" then in sdk platforms tab we have to select android 11 as it wil ive a smaller screen, then in SDK tools tab , we have to install "Android SDK build-tools","Android SDK Command-Line tools(Latest)" "Android Emulator", "Android Emulator hyperVision driver", "Android SDK Platform -tools" , so after selecting all of these options we have click ok and it will install all of these things we selected.
//* then after installing this we will will again home screen of android studio and then go to "more options" then "virtual device manager" then create a virtual device and select any phone of your choice by clicking on the + sign and then choosing the device like pixel 8 and then click next and then select any system image of your choice and then click next and then finish.

//* so now anytime we want to run our react native app we have to first start the virtual device from "android studio" then "more options" then "virtual device manager"then choose the device like pixel 8 then only we can run our app on that virtual device.

//! -----------------------------------------------------------
//! setting up environment variables
//* then we have to set environment variables, so for that we have to search env in the search bar(beside the window icon) and it will show "Edit the system environment variables" we have to click it then click on "environment variables" then in "system variables" we have click on "new" to add env variable and then variable name will be "ANDROID_HOME" and variable value will be "C:\Users\anupa\AppData\Local\Android\Sdk"  and then click ok. so now our env set up is done.

//! creating a react native app using expo
//* then we will go to  expo doc and from their guide we will create a react native with expo app by running the command "npx create-expo-app@latest" in vs code terminal it is similar to how we create a react app using vite command.

//* when our pixel 8 simulator is already running , now to run our react native app in that simulator, we have to open the terminal in vs code and run the command "npx npm start" it will start the metro bundler in the browser and then we have to press "a" in the terminal to run the app in android simulator. sometimes if we have click "r" it will also reload the app in the simulator. and to see available commands we can press "?" in the terminal.

//! deleting unnecessary folders
//* so in vs code we will first we will delete unnecessary folders . those are: - expo ,app,assets,components , constants,hooks and scripts. So after deleting these folders on the root level we will create a src folder , in this src folder we will create a app folder, then inside the app folder we create a index.tsx file.

//!react native functional component boilerplate
//* now inside the index.tsx file we will write rnfe  and it will create a react native functional component boilerplate for us.

//* Components:- components are independent and reusable  bits of code . They serve the same purpose as js functions , but work in isolation and return JSX.

//* View component :- in react native we use View component instead of div in react js . View is a container that supports layout with flexbox,style, some touch handling and accessibility controls.
//* Text component :- in react native we use Text component instead of p,h1-h6,span in react js . Text component is used for displaying text in react native app.
//! SafeAreaView :- it is a component that renders content within the safe area boundaries of a device. It is used to ensure that the content is not overlapped by notches,status bars or other screen decorations.

//* StyleSheet :- in react native we use StyleSheet to style our components instead of css in react js . StyleSheet is an abstraction similar to css StyleSheets.
//* import {View,Text,StyleSheet} from 'react-native' :- this is how we import these components from react native library.

//* like react we can also import and export , composition components
//* we already created app folder inside src folder, so in hierarchy of app folder we will create components folder, then inside components folder we will create a Greeting.tsx file. and there we will create a boilerplate using "rnfe" command.
//* and create a component like:-
/*
import { Text, View } from "react-native";

const Greet = () => {
  return (
    <View>
      <Text>Hello world from Anupam </Text>
      <Text>Hello world from Anupam</Text>
      <Text>Hello world from Anupam</Text>
 *         <Button title="Click Me" color="blue" onPress={() => alert("hello World")} />
      <Button title="Click Me" ></Button>

      


    </View>
  );
};
export default Greet;*/
//* button component is used to render a button in react native app. it is very similar to self closing button tag in html. So we also write like this:- <Button title="Click Me" /> or also write it  like this:- <Button title="Click Me" ></Button>
//! but we have to remember that always button text should be passed using title prop only like this:- <Button title="Click Me" ></Button>. Not like:- <Button >Click Me</Button>

//* so we also imported this Greet component which is returning some text.

//* now we will go inside index.tsx file and import this Greet component and use it inside the main Index component like:-
/*
const Index = () => {
  return (
    <SafeAreaView>
      <View style={{ padding: 10 }}>
        <Greet />
      </View>
    </SafeAreaView>
  );
};
*/
//* We used <safeAreaView> to make sure that our content is rendered within the safe area boundaries of the device and  ensured that the content is not overlapped by notches,status bars or other screen decorations.

//! Pressable component is a core component wrapper that can detect various stages of press interactions on any of its defined children. It is like a button component with advanced functionality like TouchableOpacity.

//* onPress:-Function that is called when the component is pressed.Requires.

//* onPressIn:-Function that is called when a press gesture starts

//*onPressOut:-Function that is called when the press gesture ends or cancelled.

//*onLongPress:-Function that is called when a long press  is detected.
/*
 * Code from PressableButtons.tsx example*/
/*
 *     <Pressable onPress={() => console.log("pressable pressed - onPress")}>
        <Text style={{ color: "blue", marginTop: 10 }}>
          I am pressable! onPress
        </Text>
      </Pressable>

 *     <Pressable onPressIn={() => console.log("pressable pressed - onPressIn")}>
        <Text style={{ color: "green", marginTop: 10 }}>
          I am pressable! onPressIn
        </Text>
      </Pressable>

 *     <Pressable   onPressOut={() => console.log("pressable pressed - onPressOut")}
      >
        <Text style={{ color: "purple", marginTop: 10 }}>
          I am pressable! onPressOut
        </Text>
      </Pressable>

*      <Pressable onLongPress={() => console.log("pressable pressed - onLongPress")}
      >
        <Text style={{ color: "orange", marginTop: 10 }}>
          I am pressable! onLongPress
        </Text>
      </Pressable>
      */

//*  then we imported the PressableButtons component  and used it inside  the main index component

//! using images
//* To display images first we will create a ImagesComponent.tsx file inside the components folder then create a boilerplate rnfe and inside the View component we will use images like below:-
//*
// import React from "react";
// import { Image, Text, View } from "react-native";

// const ImagesComponent = () => {
//   return (
//     <View>
//       <Text>Hello world </Text>
// *      {/* using image from saved images in assets folder */}
//       <Image
// *         source={require("../assets/goku2.webp")}
//         style={{ height: 200, width: 200 }}
//       />
//       {/* using image using image link  */}
// *      <Image
//         source={{
// *          uri: "https://4kwallpapers.com/images/walls/thumbs_3t/19856.jpg",
//         }}
//         style={{ height: 200, width: 200 }}
//       />
//     </View>
//   );
// };

// * export default ImagesComponent;

//* then we imported this ImagesComponent in index.tsx and used below <PressableButtons /> like this:-
/*
const Index = () => {
  return (
    <SafeAreaView>
      <View style={{ padding: 10 }}>
        <Greet />
        <PressableButtons />
 *       <ImagesComponent/>
      </View>
    </SafeAreaView>
  );
};*/

//* we have also created a UserCard component inside component folder like below:-
/* 
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

const UserCard = () => {
  return (
    <View style={{ marginHorizontal: 50 }}>
      <Image
        source={{
          uri: "https://avatars.githubusercontent.com/u/112706236",
        }}
        style={{
          marginHorizontal: 40,
          height: 200,
          width: 200,
          borderRadius: 20,
          overflow: "hidden",
          marginBottom: 20,
        }}
      />

      <Text
        style={{
          marginHorizontal: 40,
          marginBottom: 20,
          fontWeight: "bold",
        }}
      >
        Anupam Boral
      </Text>
      <Text style={{ marginHorizontal: 40, marginBottom: 20 }}>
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
        <Text>I'm pressable!</Text>
      </Pressable>
    </View>
  );
};

export default UserCard;
*/
//* then imported in index.tsx and rendered it on the ui.

//* Expressions in JSX/tsx :- with JSX/tsx you can write expressions inside curly braces, The expressions can be a variable or property or any other valid javascript expression.JSX/tsx will execute the expression and return the result.
//* Basically from a component , whatever we are returning , there we write an js expression , like some variable name, or function call oe any expression we want, to see how it works we will create file named DynamicComponent.tsx ,and inside it we will write expressions using curly braces{} , like below:-
/*
import React from "react";
import { Text, View } from "react-native";

const DynamicComponent = () => {
  const userName = "Anupam";
  const multiply = (a: number, b: number) => a * b;
  let me = { name: "anupam", age: 22 };
  return (
    <View>
      <Text>My name is {userName}</Text>
      <Text>8 * 5 = {multiply(8, 5)}</Text>
      <Text>
        {me.name} is {me.age} years old
      </Text>
    </View>
  );
};

export default DynamicComponent;
*/
//* then imported in index.tsx and rendered it on the ui.

//* using this dynamic expressions let's make a car component , inside component folder name "CarComponent.tsx" and import that in index.tsx to render the car component on the ui, like below:-
/*
import React from "react";
import { Button, Image, Text, View } from "react-native";

export default function CarComponent() {
  const carName= "Lamborghini";
  const carPrice = "$2000000";
  const carImageHeight = 300;
  const carImageWidth = 300;
  const carDesCription = "A high speed super car with turbo engine";
  const carRatings = "10⭐";

  return (
    <View>
      <Image
    
        source={{
          uri: "https://i.pinimg.com/736x/cb/6e/fc/cb6efca624cfb9811f71be5dfd33dc5d.jpg",
        }}
        style={{ height: carImageHeight, width: carImageWidth, marginLeft: 40 }}
      />
      <Text style={{paddingVertical:10, paddingHorizontal:40, fontWeight:"bold"}}>{ carName}</Text>
      <Text style={{paddingVertical:10, paddingHorizontal:40}}>Rating:-{ carRatings}</Text>
      <Text style={{paddingVertical:10, paddingHorizontal:40}}>Description:-{ carDesCription}</Text>
      <Text style={{paddingVertical:10, paddingHorizontal:40}}>Price:- {carPrice}</Text>
      
      <Button title="Add to cart" color="pink"/>
    </View>
  );
}
*/
//* then imported in index.tsx and rendered it on the ui.

//! styling components can be done using three way :- 1.inline styling , 2. internal styling ,3. external styling
//* till now we were using inline styling , but for reference we will create a component for each type of styling.
//* 1.inline styling:- inside components folder we will create a InlineStylingComponent.tsx file , and inside it we will write all the styles using inline styling like below:-
/*
import React from "react";
import { Text, View } from "react-native";

const InlineStylingComponent = () => {
  return (
    <View>
      <Text style={{ fontWeight: "bold" }}>Inline Styling Component</Text>
      <View
        style={{ height: 200, width: 200, backgroundColor: "red", margin: 10 }}
      />
      <View
        style={{
          height: 200,
          width: 200,
          backgroundColor: "yellow",
          margin: 10,
        }}
      />
      <View
        style={{ height: 200, width: 200, backgroundColor: "blue", margin: 10 }}
      />
      <View
        style={{
          height: 200,
          width: 200,
          backgroundColor: "green",
          margin: 10,
        }}
      />
    </View>
  );
};

export default InlineStylingComponent;
*/
//* then imported in index.tsx and rendered it on the ui.

//* 2. Internal styling:- To understand it , we will create a new InternalStylingComponent.tsx, and there we will create a boilerplate, below the boilerplate we will create a we will use StyleSheet.create({}) , and assign it to a styles named constant  , and now inside this StyleSheet.create({}) object we will write a property with any name , like textStyle and assign a value object as the value of it , and inside this object we can write all of the css we want to apply , and that means this textStyle is holding all of these styles , so now we can use this styles.textStyle to style any element like Text by mentioning the style attribute value to styles.textStyle, we can also create a boilerPlate which has already this StyleSheet imported from react-native using "rnfes" , so our internally styled component will look like below:-
/*
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const InternalStylingComponent = () => {
  return (
    <View>
      <Text style={styles.textStyle}>InternalStylingComponent</Text>
    </View>
  );
};

export default InternalStylingComponent;
//* we can also use other names instead of styles and textStyle
const styles = StyleSheet.create({
  textStyle: {
    margin: 20,
    padding: 20,
    backgroundColor: "teal",
    textAlign: "center",
    color: "black",
    fontSize: 20,
    borderRadius: 20,
  },
});
*/
//* then imported in index.tsx and rendered it on the ui.

//* External styling:- It is similar to internal styling but the difference is we do not write the styleSheet in the same file , so to understand it , inside components folder we will create a ExternalStylingComponent.tsx , and inside the this file using "rnfe" shortcut we will create a normal boilerplate and the, inside src folder at the same level of components folder we will create a utils folder and inside utils folder we will create style.ts file inside this file we will import StyleSheet for react-native and write some styles using styleSheet.create({textStyle:{padding:20,}}) and assign it to a constant styling and then export this constant then we will comeback to the ExternalStylingComponent.tsx  file and import this styling and then use it to style the Text by assign the style attribute value to this styling.textStyle, like below:-
/*
* in utils/style.ts
import { StyleSheet } from "react-native";

const styling = StyleSheet.create({
  textStyle: {
    padding: 20,
    margin: 20,
    fontSize: 20,
    color: "white",
    backgroundColor: "teal",
    textAlign:"center"
  },
});
export default styling;
*/
/*
*in ExternalStylingComponent.tsx 
import { View, Text } from 'react-native'
import React from 'react'
import styling from '../utils/style'

const ExternalStylingComponent = () => {
  return (
    <View>
      <Text style={styling.textStyle}>ExternalStylingComponent</Text>
    </View>
  )
}

export default ExternalStylingComponent

*/
//* then imported in index.tsx and rendered it on the ui.

//* we also used this internal styling to add more styles in carComponent , and external styling in dynamic component.

//! FlatList
//* So what if we have a lot data like a array and and we want to render that in the ui like a list , similar to what we do with the map function, so first of all inside the components folder we will create a ListData component and create a boilerplate using rnfe. then inside the component we will create an array of fruits and then inside return () inside the view Component we will write a FlatList component , which will be imported from react native, this FlatList component takes some attributes , so the first attribute is data and its value will be the fruit array which will we want to iterate, then another attribute renderItem attribute , this is basically for what we want to do with the array after iterating , so this attribute value will be a callback function like " renderItem={({ item }) => <Text>{ item}</Text>}"(see we destructured the item immediately to get exact value of the item)  , and third attribute is keyExtractor attribute  , which is to give every iterated item a unique key , like below:-
/*
const ListData = () => {
  const fruits = ["apple", "banana", "mango"];
  return (
    <View>
 *     <FlatList
 *       data={fruits}
 *       keyExtractor={(item) => item}
 *       renderItem={({ item }) => <Text>{ item}</Text>}
 *     />
    </View>
  );
};

export default ListData;
*/
//* then imported in index.tsx and rendered it on the ui.

//* another example of using FlatList
//*so again we will create arrayOfObject.tsx inside components folder , and inside it now we will create a location name array objects , every object will have a id , and a place , and we will use this locations named array of objects to iterate using FlatList,like below:-
/*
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
        keyExtractor={(item) => item.id.toString()}//* here the id was in number format but it should be in string format so we used toString() method to convert id into string
        renderItem={({ item }) => <Text>{item.place}</Text>}
      />
    </View>
  );
};

export default ArrayOfObjects;

*/

//* another example with productCards:-
//* so again we will create HugeComponent.tsx inside components folder , and inside we will create flatList using a big products array , here we will also use interface tp define the product field/params types.like below:-
/*
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

//* using typescript interface to define every product item type
interface products {
  image: string;
  name: string;
  rating: number;
  price: number;
}

const HugeComponent = () => {
  const products = [
    {
      image: "https://picsum.photos/200/300?random=1",
      name: "Product 1",
      rating: 4.5,
      price: 29.99,
    },
    {
      image: "https://picsum.photos/200/300?random=2",
      name: "Product 2",
      rating: 4.0,
      price: 19.99,
    },
    {
      image: "https://picsum.photos/200/300?random=3",
      name: "Product 3",
      rating: 3.5,
      price: 24.99,
    },
    {
      image: "https://picsum.photos/200/300?random=4",
      name: "Product 4",
      rating: 5.0,
      price: 39.99,
    },
    {
      image: "https://picsum.photos/200/300?random=5",
      name: "Product 5",
      rating: 4.2,
      price: 34.99,
    },
    {
      image: "https://picsum.photos/200/300?random=6",
      name: "Product 6",
      rating: 3.9,
      price: 21.99,
    },
    {
      image: "https://picsum.photos/200/300?random=7",
      name: "Product 7",
      rating: 4.3,
      price: 28.99,
    },
    {
      image: "https://picsum.photos/200/300?random=8",
      name: "Product 8",
      rating: 3.7,
      price: 23.99,
    },
    {
      image: "https://picsum.photos/200/300?random=9",
      name: "Product 9",
      rating: 4.6,
      price: 32.99,
    },
    {
      image: "https://picsum.photos/200/300?random=10",
      name: "Product 10",
      rating: 4.1,
      price: 27.99,
    },
    {
      image: "https://picsum.photos/200/300?random=11",
      name: "Product 11",
      rating: 3.8,
      price: 22.99,
    },
    {
      image: "https://picsum.photos/200/300?random=12",
      name: "Product 12",
      rating: 4.4,
      price: 30.99,
    },
    {
      image: "https://picsum.photos/200/300?random=13",
      name: "Product 13",
      rating: 3.6,
      price: 26.99,
    },
    {
      image: "https://picsum.photos/200/300?random=14",
      name: "Product 14",
      rating: 4.7,
      price: 35.99,
    },
    {
      image: "https://picsum.photos/200/300?random=15",
      name: "Product 15",
      rating: 4.2,
      price: 31.99,
    },
    {
      image: "https://picsum.photos/200/300?random=16",
      name: "Product 16",
      rating: 4.0,
      price: 25.99,
    },
    {
      image: "https://picsum.photos/200/300?random=17",
      name: "Product 17",
      rating: 3.9,
      price: 20.99,
    },
    {
      image: "https://picsum.photos/200/300?random=18",
      name: "Product 18",
      rating: 4.3,
      price: 29.99,
    },
    {
      image: "https://picsum.photos/200/300?random=19",
      name: "Product 19",
      rating: 4.5,
      price: 33.99,
    },
    {
      image: "https://picsum.photos/200/300?random=20",
      name: "Product 20",
      rating: 4.1,
      price: 28.99,
    },
    {
      image: "https://picsum.photos/200/300?random=21",
      name: "Product 21",
      rating: 3.7,
      price: 24.99,
    },
    {
      image: "https://picsum.photos/200/300?random=22",
      name: "Product 22",
      rating: 4.4,
      price: 32.99,
    },
    {
      image: "https://picsum.photos/200/300?random=23",
      name: "Product 23",
      rating: 4.0,
      price: 27.99,
    },
    {
      image: "https://picsum.photos/200/300?random=24",
      name: "Product 24",
      rating: 3.6,
      price: 21.99,
    },
    {
      image: "https://picsum.photos/200/300?random=25",
      name: "Product 25",
      rating: 4.6,
      price: 36.99,
    },
    {
      image: "https://picsum.photos/200/300?random=26",
      name: "Product 26",
      rating: 4.1,
      price: 30.99,
    },
    {
      image: "https://picsum.photos/200/300?random=27",
      name: "Product 27",
      rating: 3.8,
      price: 25.99,
    },
    {
      image: "https://picsum.photos/200/300?random=28",
      name: "Product 28",
      rating: 4.3,
      price: 31.99,
    },
    {
      image: "https://picsum.photos/200/300?random=29",
      name: "Product 29",
      rating: 4.2,
      price: 29.99,
    },
    {
      image: "https://picsum.photos/200/300?random=30",
      name: "Product 30",
      rating: 4.0,
      price: 26.99,
    },
    {
      image: "https://picsum.photos/200/300?random=31",
      name: "Product 31",
      rating: 3.9,
      price: 23.99,
    },
    {
      image: "https://picsum.photos/200/300?random=32",
      name: "Product 32",
      rating: 4.4,
      price: 34.99,
    },
    {
      image: "https://picsum.photos/200/300?random=33",
      name: "Product 33",
      rating: 4.1,
      price: 28.99,
    },
    {
      image: "https://picsum.photos/200/300?random=34",
      name: "Product 34",
      rating: 3.7,
      price: 22.99,
    },
    {
      image: "https://picsum.photos/200/300?random=35",
      name: "Product 35",
      rating: 4.5,
      price: 33.99,
    },
    {
      image: "https://picsum.photos/200/300?random=36",
      name: "Product 36",
      rating: 4.0,
      price: 27.99,
    },
    {
      image: "https://picsum.photos/200/300?random=37",
      name: "Product 37",
      rating: 3.6,
      price: 21.99,
    },
    {
      image: "https://picsum.photos/200/300?random=38",
      name: "Product 38",
      rating: 4.6,
      price: 35.99,
    },
    {
      image: "https://picsum.photos/200/300?random=39",
      name: "Product 39",
      rating: 4.2,
      price: 31.99,
    },
    {
      image: "https://picsum.photos/200/300?random=40",
      name: "Product 40",
      rating: 4.3,
      price: 30.99,
    },
    {
      image: "https://picsum.photos/200/300?random=41",
      name: "Product 41",
      rating: 4.1,
      price: 26.99,
    },
    {
      image: "https://picsum.photos/200/300?random=42",
      name: "Product 42",
      rating: 3.8,
      price: 24.99,
    },
    {
      image: "https://picsum.photos/200/300?random=43",
      name: "Product 43",
      rating: 4.4,
      price: 33.99,
    },
    {
      image: "https://picsum.photos/200/300?random=44",
      name: "Product 44",
      rating: 4.2,
      price: 29.99,
    },
    {
      image: "https://picsum.photos/200/300?random=45",
      name: "Product 45",
      rating: 3.7,
      price: 22.99,
    },
    {
      image: "https://picsum.photos/200/300?random=46",
      name: "Product 46",
      rating: 4.5,
      price: 34.99,
    },
    {
      image: "https://picsum.photos/200/300?random=47",
      name: "Product 47",
      rating: 4.1,
      price: 30.99,
    },
    {
      image: "https://picsum.photos/200/300?random=48",
      name: "Product 48",
      rating: 4.0,
      price: 25.99,
    },
    {
      image: "https://picsum.photos/200/300?random=49",
      name: "Product 49",
      rating: 3.9,
      price: 21.99,
    },
    {
      image: "https://picsum.photos/200/300?random=50",
      name: "Product 50",
      rating: 4.3,
      price: 32.99,
    },
  ];

  //* here we used products interface to define item types
  const renderItemFunc = ({ item }: { item: products }) => {
    return (
      <View style={styles.productContainer}>
        <Image style={styles.image} source={{ uri: item.image }} />
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.rating}>Rating: {item.rating}⭐</Text>
        <Text style={styles.price}>Price : ${item.price}</Text>
      </View>
    );
  };
  return (
    <View>
      <FlatList
        data={products}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItemFunc}
      />
      <Text>HugeComponent</Text>
    </View>
  );
};

export default HugeComponent;
const styles = StyleSheet.create({
  productContainer: {
    alignItems: "center",
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  rating: {
    fontSize: 16,
    color: "#888",
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    color: "#000",
    marginTop: 5,
  },
});

*/

//! Props
//* To pass data from the parent component to to child component we use props .
//* Props/properties are arguments passed into components. Props are passed to components via HTML attributes.
//* it is similarly to how we pass props in react.
//* So inside the components folder we will create a ParentComponent.tsx and childComponent.tsx, and create boilerplate in both , then in parent component we will import the child component and inside the View we will composition the child component and pass name , age , hobbies prop, then we will receive the props in the child component and directly destructure the prop and and also in the child component we will create a interface to provide the types of every prop we are receiving and then  we will use those props in the child component using Text component.and then import the parent into index.tsx and render it , like below:-
/*
*parent component 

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

*/

/*
*child component
import { View, Text } from 'react-native'
import React from 'react'

interface ChildProps{
  name: string;
  age: number,
  hobbies:string[]
}
const ChildComponent = ({name,age,hobbies}:ChildProps) => {
  return (
    <View>
      <Text>Name :{ name}</Text>
      <Text>Age: {age }</Text>
      <Text>Hobbies: {hobbies }</Text>
    </View>
  )
}

export default ChildComponent
*/
//* another example using props
//* so we have some data inside products array(in index.tsx) and we created a Product.tsx file from it we are exporting <Product/> component , and in index.tsx file we will composition this component and pass name, description, price, isfeatured, image as prop into the product component and then receive the props data in product component and also create a ProductsProp interface to define the type of the every prop item, and then using it we will create a card, and as we are using flat list in  index.tsx so for every item it will create a itemCard like below:-
/*
*In index.tsx
import Product from "../components/Product";

const Index = () => {
  const products = [
    {
      productName: "Product A",
      productImage:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productPrice: 19.99,
      productDescription: "Description for Product A",
      isFeatured: true,
    },
    {
      productName: "Product B",
      productImage:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productPrice: 19.99,
      productDescription: "Description for Product A",
      isFeatured: true,
    },
    {
      productName: "Product C",
      productImage:
        "https://images.unsplash.com/photo-1620987278429-ab178d6eb547?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productPrice: 19.99,
      productDescription: "Description for Product A",
      isFeatured: true,
    },
    {
      productName: "Product D",
      productImage:
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productPrice: 19.99,
      productDescription: "Description for Product A",
      isFeatured: false,
    },
  ];

  return (
    <SafeAreaView>
      <View style={{ padding: 10 }}>

        
*        <FlatList
*          data={products}
*          renderItem={({ item }) => (
*            <Product
*              name={item.productName}
*              image={item.productImage}
*              price={item.productPrice}
*              description={item.productDescription}
*              isFeatured={item.isFeatured}
*            />
*          )}
*        />
      </View>
    </SafeAreaView>
  );
};
*/
/*
* in components/product.tsx 
import { View, Text, Image, StyleSheet } from "react-native";

*interface ProductProps {
  name: string;
  price: number;
  isFeatured: boolean;
  image: string;
  description: string;
}

const Product = ({
  name,
  price,
  isFeatured,
  image,
  description,
* }: ProductProps) => {
  return (
*    <View style={styles.productContainer}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.productImage} />
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.productName}>{name}</Text>
        <Text style={styles.productPrice}>${price}</Text>
        {isFeatured && <Text style={styles.featuredTag}>Featured</Text>}
        <Text style={styles.productDescription}>{description}</Text>
      </View>
    </View>
  );
};

* const styles = StyleSheet.create({
  productContainer: {
    flexDirection: "row",
    padding: 16,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
  },
  imageContainer: {
    flex: 1,
    marginRight: 16,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  contentContainer: {
    flex: 2,
  },
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    color: "#666",
    marginBottom: 4,
  },
  featuredTag: {
    backgroundColor: "#f0f0f0",
    padding: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  productDescription: {
    fontSize: 14,
  },
});

export default Product;
*/

//! Conditional rendering
//* Conditional rendering in react- native works the same way as conditional rendering works in javascript,we can use javascript operators like if , & or ternary to represent the current state and let react native update the Ui to match them.

//* Conditional rendering using if operator :- we have created a  ConditionalStatement.tsx component and inside it we will use if operator to conditionally render valid password or invalid password component , like below:-
/*
import {  Text } from 'react-native'
import React from 'react'

//* valid pass component
const ValidPassword=()=> <Text>Valid Password</Text>
const InvalidPassword=()=> <Text>Invalid Password</Text>

//* conditional function
const Password = ({ isValid }:{isValid:boolean}) => {
  /** when prop value is true return  valid password component otherwise return invalid password component*/
/*  if (isValid) {
   return <ValidPassword/>
  }

  return <InvalidPassword/>
}
const ConditionalStatement = () => {
  return <Password isValid={true } />
}

export default ConditionalStatement
*/

//* then imported in index.tsx and rendered it on the ui.

//* And operator(&&):- we crated a AndOperator.tsx component, and inside it we used && operator to conditionally render the number of items in the cart, like below:-
/*
import { View, Text, FlatList } from "react-native";

const AndOperator = () => {
  const groceries = ["milk", "bread", " eggs", "cheese"];

  return (
    <View>
      <Text>Cart 🛒</Text>
*      {groceries.length > 0 && (
*        <Text>You have {groceries.length} items in your Cart</Text>
      )}

      <View>
        <Text>👇 Groceries</Text>

        <FlatList
          data={groceries}
          renderItem={({ item }) => <Text>{item}</Text>}
        />
      </View>
    </View>
  );
};

export default AndOperator;
*/
//* then imported in index.tsx and rendered it on the ui.

//* Ternary:- we have also rendered conditionally using ternary operator , so we created TernaryOperator.tsx file and inside it we render password value conditionally using ternary operator, like below:-
/*
import {  Text } from 'react-native'
import React from 'react'

//* valid pass component
const ValidPassword=()=> <Text>Valid Password</Text>
const InvalidPassword=()=> <Text>Invalid Password</Text>

//* conditional function
const Password = ({ isValid }:{isValid:boolean}) => {
  
  // * when prop value is true return  valid password component otherwise return invalid password component using ternary operator
 return isValid?<ValidPassword/> :<InvalidPassword/>

}
const TernaryOperator = () => {
  return <Password isValid={true } />
}

export default TernaryOperator
*/
//* then imported in index.tsx and rendered it on the ui.

//! State
//* State is built-in react js object that is used to contain data or information about a specific component.A component's state can change over time ,whenever it changes , the component re-renders.
//* useState() hook:- useState hook allows us to track state in a functional component .State generally refers to data or properties that need to be tracking in am application.
//* example 1(updating count) :- see withState.tsx file inside components folder, like below:-
/*
import { useState } from "react";
import { Button, Text, View } from "react-native";

const WithState = () => {


  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
      <Button title="Decrement" onPress={() => setCount(count - 1)} />
    </View>
  );
};

export default WithState;

*/
//* then imported in index.tsx and rendered it on the ui.

//* example 2(updating array):- see UpdateArray.tsx file inside components folder, like below:-
/*
import { useState } from "react";
import { Button, FlatList, Text, View } from "react-native";

const UpdateArray = () => {
  const [friends, setFriends] = useState(["Alex", "John", "Jordan"]);

  const addOne = () => setFriends([...friends, "Anupam"]);
  const removeOne = () => setFriends(friends.filter((f) => f !== "John"));
  const updateOne = () =>
    setFriends(friends.map((f) => (f === "Alex" ? "Alex Smith" : f)));

  return (
    <View>
      <FlatList
        data={friends}
        keyExtractor={(friend) => friend}
        renderItem={({ item }) => <Text>{item}</Text>}
      />

      <Button title="Add One" onPress={addOne} />
      <Button title="Remove One" onPress={removeOne} />
      <Button title="Update One" onPress={updateOne} />
    </View>
  );
};

export default UpdateArray;
*/
//* then imported in index.tsx and rendered it on the ui.

//* example 3(updating object):- see UpdateObject.tsx file inside components folder, like below:-
/*
import { useState } from "react";
import { Button, Text, View } from "react-native";

const UpdateObject = () => {
  const [movie, setMovie] = useState({
    title: "Equalizer 3",
    ratings: 7,
  });

  const handleClick = () => {
    setMovie({ ...movie, ratings: 5 });
  };

  return (
    <View>
      <Text>{movie.title}</Text>
      <Text>{movie.ratings}</Text>
      <Button title="Change Ratings" onPress={handleClick} />
    </View>
  );
};

export default UpdateObject;
*/
//* then imported in index.tsx and rendered it on the ui.

//! Sharing state using props
//* we can share state using props from a parent component to child components using props , so to see how it works , we have created SharingState.tsx file inside components folder which will be parent component and componentOne.tsx , componentTwo.tsx which will be child components , now in parent component we will create a state  variable count and setCount and then share these to child component like below:-
/*
//* SharingState.tsx file
 import { View } from "react-native";

import { useState } from "react";
import ComponentOne from "./ComponentOne";
import ComponentTwo from "./ComponentTwo";



const SharingState = () => {
*  const [count, setCount] = useState(0);

  return (
    <View>
*      <ComponentOne count={count} onClickHandler={() => setCount(count + 1)} />
*      <ComponentTwo count={count} onClickHandler={() => setCount(count + 1)} />
    </View>
  );
};

export default SharingState; 
*/
//* then receive the props in child components and use it and also define the types of the received props using interface like, below:-
/*
//* in ComponentOne.tsx file
import { Button, Text, View } from "react-native";

interface ComponentOneProps {
  count: number;
  onClickHandler: () => void;
}

const ComponentOne = ({ count, onClickHandler }: ComponentOneProps) => {
  return (
    <View>
      <Text>Component One</Text>
      <Text>{count}</Text>
      <Button title="Press Me" onPress={onClickHandler} />
    </View>
  );
};

export default ComponentOne;
*/

/* 
//* ComponentTwo.tsx file
import { Button, Text, View } from "react-native";

interface ComponentTwoProps {
  count: number;
  onClickHandler: () => void;
}

const ComponentTwo = ({ count, onClickHandler }: ComponentTwoProps) => {
  return (
    <View>
      <Text>Component Two</Text>
      <Text>{count}</Text>
      <Button title="Press Me" onPress={onClickHandler} />
    </View>
  );
};

*/
//* then imported SharingState component in index.tsx and rendered it on the ui.

//* another example of updating state using toggle a button
//* we will create a file by creating a ToggleButton.tsx file and create a button , which will toggle between true and false on click of the btn and depending on this value we will show on/off. like below:-
/*
import { View, Text, Button } from 'react-native'
import React, { useState } from 'react'

const ToggleButton = () => {
*  const [isOn, setIsOn] = useState(false);
  return (
    <View>
      <Text >{isOn ? "On" : "Off"}</Text>
 *     <Button title='Toggle' onPress={()=>setIsOn(!isOn)}/>
    </View>
  )
}

export default ToggleButton
*/
//* then imported in index.tsx and rendered it on the ui.

//! Let's create a basic weather app using some manual data(without api call) like below:-
/*
//* in Weather.tsx 
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

const weatherData = {
  London: "20°C, Clear",
  Paris: "22°C, Sunny",
  NewYork: "18°C, Cloudy",
};

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");

  const getWeather = () => {
    setWeather(weatherData[city] || "No data available");
  };

  return (
    <View>
      <Text style={styles.title}>Weather App</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter city"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Get Weather" onPress={getWeather} />
      {weather ? <Text style={styles.weather}>{weather}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    width: "100%",
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  weather: {
    fontSize: 18,
    marginTop: 20,
  },
});

export default WeatherApp;
*/
//* then imported in index.tsx and rendered it on the ui.

//* Color picker challenge
//* on the ui we will display some color circles and on click of any color backGround color will be changed to the clicked color, so we will create a ColorPicker.tsx file , inside it we will create an array of colors and iteate this array and for every color we will create an circle , and to track the clicked color we will create state variable with initial value of white, and when the user click on any color the state variable will update and then backGround color will also update, like below :-
/*
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const colors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF"];

const ColorPicker = () => {
  const [selectedColor, setSelectedColor] = useState("#FFFFFF");

  return (
    <View style={{ backgroundColor: selectedColor }}>
      <Text style={styles.title}>Pick a Color</Text>
      <View style={styles.colorsContainer}>
        {colors.map((color) => (
          <TouchableOpacity
            key={color}
            style={[styles.colorBox, { backgroundColor: color }]}
            onPress={() => setSelectedColor(color)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  colorsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  colorBox: {
    width: 60,
    height: 60,
    margin: 5,
    borderRadius: 30,
  },
});

export default ColorPicker;
*/
//* then imported in index.tsx and rendered it on the ui.

//* built a simple todo app
/*
import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Define the type for a Todo item
interface Todo {
  id: string;
  text: string;
}

// Define the type for the renderTodo function parameter
interface TodoItemProps {
  item: Todo;
}


//* Main Application Component
 //* A functional React Native component managing a simple Task List.
 
const TodoList = () => {
  //* --- State Management ---

  //* Stores current user input from the TextInput
  const [text, setText] = useState<string>("");

  //* Collection of task objects (likely defined by a 'Todo' interface elsewhere)
  const [todos, setTodos] = useState<Todo[]>([]);

  // *--- Logic / Handlers ---

  
 //*  * Validates input and adds a new task to the list.
 //*  * Uses spread operator to maintain immutability of the 'todos' array.
   
  const addTodo = () => {
    //* Prevent adding empty tasks or tasks containing only whitespace
    if (text.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now().toString(), // Generates a unique ID based on current timestamp
          text,
        },
      ]);
      setText(""); // Resets input field after successful addition
    }
  };

  **
   //* Removes a specific task by filtering out the matching ID.
   //* @param id - The unique identifier of the task to delete
  
  const removeTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

 
   //* Helper function to trigger task creation (used for keyboard 'done' action)
  /
  const handleSubmit = () => {
    addTodo();
  };

  //*--- Rendering ---


   //* Render function for FlatList items.
   //* Wraps task text in a TouchableOpacity to allow deletion on tap.
   
t renderTodo = ({ item }: TodoItemProps) => (
    <TouchableOpacity
      onPress={() => removeTodo(item.id)} // Delete task when pressed
      style={styles.todoItem}
    >
      <Text style={styles.todoText}>{item.text}</Text>
    </TouchableOpacity>
  );

  return (
    <View>
      <Text style={styles.header}>To-Do List</Text>

      {/* Input section for new tasks *}
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText} // Updates 'text' state on every keystroke
        placeholder="Add a new task"
        onSubmitEditing={handleSubmit} // Allows adding task via keyboard 'Enter'
        returnKeyType="done"
      />

      <Button title="Add Task" onPress={addTodo} />

      {/* Efficiently renders the scrollable list of tasks *}
      <FlatList
        data={todos}
        renderItem={renderTodo}
        keyExtractor={(item) => item.id} // Provides a unique key for list reconciliation
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  todoItem: {
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  todoText: {
    fontSize: 18,
  },
});

export default TodoList;

*/

//* then imported in index.tsx and rendered it on the ui.

//* useEffect Data fetching example 1:- see DataFetching.tsx
//* like below:-
/*
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

interface DataProps {
  id: number;
  title: string;
  body: string;
}

const DataFetching = () => {
  const [data, setData] = useState([]);
  //* using useEffect with empty dependency array to call it only on first mount
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
      );
      const result = await response.json();
      setData(result);
      // console.log(result);
    };

    try {
      fetchData();
    } catch (error) {
      console.error(error);
    }
  }, []);

  return (
    <View>
      {data.length ? (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }: { item: DataProps }) => (
            <View>
              <Text>{item.id}</Text>
              <Text>{item.title}</Text>
            </View>
          )}
        />
      ) : (
        <Text>Loading...</Text>
      )}
    </View>
  );
};

export default DataFetching;

*/
//* then imported in index.tsx and rendered it on the ui.

//* useEffect Data fetching example 2:- see SeaFoodMeals.tsx
//* (as the api was not working used another of basket ball players) like below:-
/*
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const SeafoodMeals = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch(
          "https://api.worldnewsapi.com/top-news?source-country=us&language=en&api-key=78ba0a3f03364ea5bf69bbaf0c915098",
        );
        // console.log(response)
        const data = await response.json();
      
        setMeals(data.top_news[0].news);
      } catch (err: any) {
        console.log(err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  if (loading) {
    return <Text style={styles.text}>Loading...</Text>;
  }

  if (error) {
    return <Text style={styles.text}>Error: {error}</Text>;
  }

  return (
    <View>
      <FlatList
        data={meals}
        keyExtractor={(item: any) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.author}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  text: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 18,
  },
});

export default SeafoodMeals;

*/
//* then imported in index.tsx and rendered it on the ui.

//* useEffect Data fetching(challenge) example 2:- see SeaFoodMeals.tsx
/*
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const SeafoodMeals = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch(
          "https://api.worldnewsapi.com/top-news?source-country=us&language=en&api-key=78ba0a3f03364ea5bf69bbaf0c915098",
        );
        // console.log(response)
        const data = await response.json();
      
        setMeals(data.top_news[0].news);
      } catch (err: any) {
        console.log(err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  if (loading) {
    return <Text style={styles.text}>Loading...</Text>;
  }

  if (error) {
    return <Text style={styles.text}>Error: {error}</Text>;
  }

  return (
    <View>
      <FlatList
        data={meals}
        keyExtractor={(item: any) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.author}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  text: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 18,
  },
});

export default SeafoodMeals;

*/
//* then imported in index.tsx and rendered it on the ui.

//* useEffect Data fetching(challenge) example :- see RandomUser.tsx (rendering random user cards) like below:-
/*
import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const RandomUserComponent = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://randomuser.me/api/?results=10",
        );
        // console.log(response.data)
        setUsers(response.data.results);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <Text style={styles.loadingText}>Loading...</Text>;
  }

  if (error) {
    return <Text style={styles.errorText}>Error: {error}</Text>;
  }

  const renderItem = ({ item }: any) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.picture.thumbnail }} style={styles.avatar} />
      <View style={styles.infoContainer}>
        <Text
          style={styles.name}
        >{`${item.name.first} ${item.name.last}`}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={users}
      renderItem={renderItem}
      keyExtractor={(item: any) => item.login.uuid}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  email: {
    fontSize: 14,
    color: "#666",
  },
  loadingText: {
    textAlign: "center",
    marginTop: 20,
  },
  errorText: {
    textAlign: "center",
    marginTop: 20,
    color: "red",
  },
});

export default RandomUserComponent;

*/
//* then imported in index.tsx and rendered it on the ui.

//! useReducer() hook
//* useReducer() is a hook that is similar to useState,but it is designed for more complex state objects or state transition that involves multiple sub-values,It allows you to manage state in a functional , immutable way. this hook takes two parameters/arguments first is reducer function ,it tells the compiler how we are going to change our state and second is the initial state.
//* steps example:-

// The useReducer Hook is the alternative to useState Hook.
// If you find yourself keeping track of multiple pieces of state that rely on complex logic, useReducer may be useful.

// The useReducer Hook returns the current (state) and a (dispatch) method.

// State as the name suggest will be the "state" of your component.
// dispatch will allow you to change that state, Think of it is like [val, setVal]

// useReducer accepts two parameters (reducer, initialState)

// The reducer function contains your custom state logic
//  The initialState can be a simple value but generally will contain an object.

// 1 👇
// import { useReducer } from "react";

// const Counter = () => {
// 2 👇
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <div>
//       {/*  6 👇 */}
//       <button onClick={() => dispatch({ type: "increment" })}>+</button>
//       <button onClick={() => dispatch({ type: "decrement" })}>-</button>
//       <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
//       <h1>{state.count}</h1>
//     </div>
//   );
// };

// 3 👇
// const initialState = { count: 0 };

// 4 👇
// const reducer = (state, action) => {
// 5 👇
//   switch (action.type) {
//     case "increment":
//       return {
//         ...state,
//         count: state.count + 1,
//       };
//     case "decrement":
//       return {
//         ...state,
//         count: state.count - 1,
//       };
//     case "reset":
//       return {
//         ...state,
//         count: 0,
//       };
//     default:
//       return state;
//   }
// };
// ----------------------------------

//* example 1 : see counter.tsx in component folder like below:-
/*  import React, { useReducer } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

interface State {
  count: number;
}

type Action = { type: "increment" } | { type: "decrement" };

const initialState: State = { count: 0 };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      throw new Error("Unhandled action type");
  }
}

const Counter: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <View>
      <Text>Count: {state.count}</Text>
      <Button
        title="Increment"
        onPress={() => dispatch({ type: "increment" })}
      />
      <Button
        title="Decrement"
        onPress={() => dispatch({ type: "decrement" })}
      />
    </View>
  );
};

export default Counter;
*/
//* then imported in index.tsx and rendered it on the ui.

//* example 2 of using useReducer.tsx :- TodoWithUseReducer.tsx , like below:-
/*
import React, { useReducer, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Define the types for the state and actions
interface Todo {
  id: string;
  text: string;
}

interface State {
  todos: Todo[];
}

interface AddTodoAction {
  type: "ADD_TODO";
  payload: string;
}

interface RemoveTodoAction {
  type: "REMOVE_TODO";
  payload: string;
}

type Action = AddTodoAction | RemoveTodoAction;

// Define initial state
const initialState: State = { todos: [] };

// Define reducer function
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TODO":
      return {
        todos: [
          ...state.todos,
          { id: Date.now().toString(), text: action.payload },
        ],
      };
    case "REMOVE_TODO":
      return {
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    default:
      return state;
  }
};

const TodoWithUseReducer: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [inputValue, setInputValue] = useState<string>("");

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: "ADD_TODO", payload: inputValue });
      setInputValue("");
    }
  };

  const handleRemoveTodo = (id: string) => {
    dispatch({ type: "REMOVE_TODO", payload: id });
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Enter a todo"
        value={inputValue}
        onChangeText={setInputValue}
      />

      <Button title="Add Todo" onPress={handleAddTodo} />

      <FlatList
        data={state.todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item.text}</Text>
            <TouchableOpacity onPress={() => handleRemoveTodo(item.id)}>
              <Text style={styles.removeButton}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  todoText: {
    fontSize: 16,
  },
  removeButton: {
    color: "red",
  },
});

export default TodoWithUseReducer;
*/
//* then imported in index.tsx and rendered it on the ui.

//! Updatable userProfile component:- see UserProfile.tsx
/*
import { useReducer, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

// Define the types for the state and actions
interface Profile {
  id: string;
  name: string;
  age: number;
}

interface State {
  profiles: Profile[];
}

interface AddProfileAction {
  type: "ADD_PROFILE";
  payload: { name: string; age: number };
}

interface RemoveProfileAction {
  type: "REMOVE_PROFILE";
  payload: string;
}

interface UpdateProfileAction {
  type: "UPDATE_PROFILE";
  payload: { id: string; name: string; age: number };
}

type Action = AddProfileAction | RemoveProfileAction | UpdateProfileAction;

// Define initial state
const initialState: State = { profiles: [] };

// Define reducer function
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_PROFILE":
      return {
        profiles: [
          ...state.profiles,
          {
            id: Date.now().toString(),
            name: action.payload.name,
            age: action.payload.age,
          },
        ],
      };
    case "REMOVE_PROFILE":
      return {
        profiles: state.profiles.filter(
          (profile) => profile.id !== action.payload
        ),
      };
    case "UPDATE_PROFILE":
      return {
        profiles: state.profiles.map((profile) =>
          profile.id === action.payload.id
            ? { ...profile, name: action.payload.name, age: action.payload.age }
            : profile
        ),
      };
    default:
      return state;
  }
};

const UserProfileApp: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddProfile = () => {
    if (name.trim() && age.trim()) {
      dispatch({
        type: "ADD_PROFILE",
        payload: { name, age: parseInt(age, 10) },
      });
      setName("");
      setAge("");
    }
  };

  const handleUpdateProfile = (id: string) => {
    if (name.trim() && age.trim()) {
      dispatch({
        type: "UPDATE_PROFILE",
        payload: { id, name, age: parseInt(age, 10) },
      });
      setName("");
      setAge("");
      setEditingId(null);
    }
  };

  const handleRemoveProfile = (id: string) => {
    dispatch({ type: "REMOVE_PROFILE", payload: id });
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter age"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />
      {editingId ? (
        <Button
          title="Update Profile"
          onPress={() => handleUpdateProfile(editingId)}
        />
      ) : (
        <Button title="Add Profile" onPress={handleAddProfile} />
      )}
      <FlatList
        data={state.profiles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.profileItem}>
            <Text style={styles.profileText}>
              {item.name}, {item.age} years old
            </Text>
            <TouchableOpacity
              onPress={() => {
                setName(item.name);
                setAge(item.age.toString());
                setEditingId(item.id);
              }}
            >
              <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleRemoveProfile(item.id)}>
              <Text style={styles.removeButton}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  profileItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  profileText: {
    fontSize: 16,
    flex: 1,
  },
  editButton: {
    color: "blue",
    marginRight: 10,
  },
  removeButton: {
    color: "red",
  },
});

export default UserProfileApp;*/

//* useContext() hook:-
//* React context is a way to manage state globally.It can be used together with the useState hook to share state between deeply nested components more easily then with useState alone.
//*  so first inside src folder we will create an contexts folder inside it we will create UserContexts.tsx file and in this file we will create the context like below:-
/*
import { createContext, Dispatch, ReactNode, SetStateAction, useState } from "react";

interface UserContextType {
  user: string;
  setUser: Dispatch<SetStateAction<string>>;
}
//* creating context and setting initial value to undefined
const UserContext = createContext<UserContextType | undefined>(undefined);

const UserProvider = ({ children }:{children:ReactNode}) => {
  const [user, setUser] = useState("Anupam");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
*/

//* then go to index.tsc file and in this file we will wrap a file ComponentD.tsx( a file we just created with basic boilerplate) with UserProvider wrapper(if we want to access the context in other file we have to wrap that will also within this UserProvide wrapper). like below:-

/*
    <UserProvider>
          <ComponentD/>
        </UserProvider>
*/

//* then go to ComponentD file and access the context like below:-
/*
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

  return (
    <View>
      <Text>{ user }</Text>
    </View>
  );
};

export default ComponentD;
*/

//* Another example : adding a random number
//* in RandomNumberContext.tsx file inside  contexts folder
/*
import React, { createContext, ReactNode, useState } from "react";

interface RandomNumberContextType {
  num: number[];
  addNumber: (n: number) => void;
}

interface NumberProviderProps {
  children: ReactNode;
}

const RandomNumberContext = createContext<RandomNumberContextType | undefined>(
  undefined,
);

const NumberProvider: React.FC<NumberProviderProps> = ({ children }) => {
  const [num, setNum] = useState([]);

  const addNumber = (n: number) => {
    setNum((prevNum) => [...prevNum, n]);
  };

  return (
    <RandomNumberContext.Provider value={{ num, addNumber }}>
      {children}
    </RandomNumberContext.Provider>
  );
};

export {RandomNumberContext, NumberProvider}
*/

//* in index.tsx inside app folder
/* 
        <NumberProvider>
          <RandomNumber />
          <AddRandomNumber/>
        </NumberProvider>
*/

//* in RandomNumber.tsx inside components folder
/*
import { View, Text, FlatList, StyleSheet } from 'react-native'
import React, { useContext } from 'react'
import { RandomNumberContext } from '../contexts/RandomNumberContext'

const RandomNumber = () => {
  const {num}=useContext(RandomNumberContext)
  return (
    <View>
      <Text style={styles.header}>Numbers List</Text>
      <FlatList data={num} keyExtractor={(item) => item.id} renderItem={({ item }) => <Text style={styles.item}>{ item.name}</Text>} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  item: {
    fontSize: 18,
    marginVertical: 8,
  },
});
export default RandomNumber
*/
//* in AddRandomNumber.tsx inside components folder
/* 
import { useContext } from "react";
import { Button } from "react-native";
import { RandomNumberContext } from "../contexts/RandomNumberContext";

const AddRandomNumber = () => {
  const { addNumber } = useContext(RandomNumberContext);

  const handleAddNumber = () => {
    addNumber({
      id: String(Date.now()),
      name: "Number " + Math.floor(Math.random() * 100),
    });
  };

  return <Button title="Add Random Number" onPress={handleAddNumber} />;
};

export default AddRandomNumber;

*/

//! creating custom hook to fetch data
//* inside src folder we created a hooks folder and inside hooks folder we created useFetch.ts file in this hook we will write the hook to fetch data like below:-
/*
import { useState, useEffect } from "react";

const useFetch = (url: string) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setData(data));
  }, [url]);

  return [data];
};

export default useFetch;
*/

//* then inside components folder we will create a withCustom.tsx file and here we will use this useFetch custom hook to fetch data and render it on the ui.like below:-
/*
import useFetch from "../hooks/useFetch";
import { Text, FlatList } from "react-native";

const WithCustomHook = () => {
  //* using our custom hook 👇
*  const [data] = useFetch("https://jsonplaceholder.typicode.com/todos");

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <Text>{item.title}</Text>}
    />
  );
};

export default WithCustomHook;
*/

//* another example of using custom hook for form input
//* useFormInput.tsx inside hooks folder
/*
import { useState } from "react";

const useFormInput = (initialValue = "") => {
  const [value, setValue] = useState(initialValue);

  const handleChange = (text:any) => {
    setValue(text);
  };

  return {
    value,
    onChange: handleChange,
  };
};

export default useFormInput;
*/

//* inside MyForm.tsx inside components folder
/*
import { View, TextInput, Text, Button, StyleSheet } from "react-native";
import useFormInput from "../hooks/useFormInput";

const MyForm = () => {
  const nameInput = useFormInput("");
  const emailInput = useFormInput("");

  const handleSubmit = () => {
    console.log("Name:", nameInput.value);
    console.log("Email:", emailInput.value);

    console.warn("Name:", nameInput.value);
    console.warn("Email:", emailInput.value);
  };

  return (
    <View>
      <Text style={styles.label}>Name:</Text>
      <TextInput
        style={styles.input}
        value={nameInput.value}
        onChangeText={nameInput.onChange}
        placeholder="Enter your name"
      />
      <Text style={styles.label}>Email:</Text>
      <TextInput
        style={styles.input}
        value={emailInput.value}
        onChangeText={emailInput.onChange}
        placeholder="Enter your email"
        keyboardType="email-address"
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
  },
});

export default MyForm;
*/

//* then imported in index.tsx and rendered it on the ui.

//* after huxn showed how to use tailwind css with react native using native wind , and expo router and zustand , to see how these things works watch from 4h 34 m .
