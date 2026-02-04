//! Why react native?
//* React Native is a popular framework for building mobile applications using JavaScript and React. Here are some reasons why developers choose React Native:

//* 1. Cross-Platform Development: React Native allows developers to write code once and deploy it on both iOS and Android platforms, significantly reducing development time and effort.

//* 2. Native Performance: React Native uses native components, which means that apps built with React Native can achieve performance levels similar to those of native apps.
//* Before we are native building mobile applications for multiple platforms was a nightmare you had to write separate code bases for IOS and Android which meant double the work higher costs and slower development cycles but with the react native you can write a single code base that works seamlessly on both platforms making development faster cheaper and more efficient and it's not just me saying this Big companies like Meta Discord Microsoft Tesla Amazon Airbnb and even call of duty use react native to build their mobile apps react native has evolved so much that you'll find fewer people fluttering these days and with the release of reacts new architecture performance has been improved significantly so the next time someone says hey react native apps are slow just take a deep breath and say not anymore flutter boy let me break it down
//*  first there's the new JSI (javascript interface) which replaces old bridge ,allowing javascript to communicate their directly with a native code for faster and smoother performance then they're the new Turbo modules that load native modules only when needed reducing starting  time in memory usage and third there's a new thing called fabric which optimizes UI rendering making animations gestures and updates faster and more efficient. With JSI, turbo modules, and fabric react native apps are now as fast and smooth as the native ones and aside from its new architecture cross platform support and native components,react native also supports hot reloading,which will allow to see the changes instantly

// *Which means that if you already know javascript and react you can quickly pick up react native and that's exactly what we'll do today in this video we'll use expo to build a react native application and before you say wait real developers don't use expo, hold on(wait), if you check react native's official documentation expo is the recommended way to get started

//*what is expo?
// * we're familiar with tools like Vite(bundler) right well expo is  just that only for react native apps it provides many tools and services that simplify development And help you build your app more easily expo is the react native what next GS is the react It's a framework that simplifies react native development by handling the development Set up which means that you don't need to separately instal Android studio native dependencies and pre build components for navigation ,gestures, camera ,maps and it also supports over the air updates, more So your app users can get the latest code without needing app store approves and this is huge with expo you can deploy your app in minutes
//*   But don't just think my word for it companies like discord, Burger King ,CoinBase ,Xbox and more than 2000 companies are using expo for their tools And expo just like next js, just keeps on getting better so if you still think react native CLI is the better option ,then think twice so now that you understand the importance of react native and apparently how easy it is to build apps with it let me show you i'll first teach you some basic react native concepts and then to very quickly to this video you'll build a real mobile movie application so let's dive in, we've already talked about the benefits and drawbacks of react native and how expo can make your life easier .
//*   Now it's time to dive into the code and see how it works, If you have worked with react js, before Then do you know that the syntax will  be so much similar with react js So let me show you the ins and outs of react native code we can cheque out how it looks and how it functions when compared to react native  to help you understand the similarities but also the differences between the two so super quickly you'll understand the react native components and how to use them when coding and react native you use javascript just like with react But instead of rendering html elements you'll be rendering native mobile components
//* Take Take a look at this basic react native component here we're importing two important components for react native library:-  View and Text then we create a functional component called app that returns the text component wrapped inside of a view
import React from "react";
import { View, Text } from "react-native";

const App = () => {
  return (
    <View>
      <Text>Hello, React Native!</Text>
    </View>
  );
};

//* what's interesting here is that we're using jsx syntax which makes it super easy to create and the visualize components in a more html like way but if you take a closer look you can quickly see that this is neither P tag nor an H tag nor anything that we're used to while writing code that runs in the browser In react native we use text instead It's pretty straightforward the text component is used to display text in the app and you can style it using the same css like  syntax  as in react you can set the font size color and weight using the style prop reactive also offers a style sheet utility that allows you to be fine styles by creating a single javascript object this is super handy in larger applications as it optimizes performance but as we all know tailwind Css is rising in popularity so in reactNative  world "NativeWind" came into the picture allowing you to write tailwind like CSS.
// *let's talk about the view component, Think of it as a box or container that holds Similar to the development in html but with some added functionality specific to mobile apps the view component is often used to create layout structures for other components(like div component in react) It has many different props that can be used to control its appearance in behaviour And one thing to note is that the view component uses flexbox layout by default which makes it really easy to control how its children components are laid out So you can use flexbox properties like flex direction, justify content, align items to achieve any layout you want but what if you want to add some interactivity to your react native apps well get excited because there are some amazing components that do just that components for creating buttons links and other interactive elements The first one on the list is touchableOpacity which is great if you want to create a simple button, very similar to react btn component but with more available customization.and instead of an onclick in react native you're not clicking it you're pressing it so let's provide an onPress .like-

<TouchableOpacity onPress={() => alert("Button Pressed!")}>
  <Text>Press Me</Text>
</TouchableOpacity>;

//* a second similar component is called a TouchableHighlight which allows "views" to respond to touch in a unique way when touched the component reduces the opacity of the wrapped div revealing the underlying color

<TouchableHighlight
  onPress={() => alert("Button Pressed!")}
  underlayColor="lightgray"
>
  <Text>Press Me</Text>
</TouchableHighlight>;

//*and then there's the touchableWithoutFeedback which is there if you need to create an element that is clickable but you don't want it to have any visual feedback when pressed It It is super useful when creating links or images that don't need any additional effects
<TouchableWithoutFeedback onPress={() => alert("Image Pressed!")}>
  <Text style={{ color: "blue" }}>Press Me</Text>
</TouchableWithoutFeedback>;

// * apart from these touchable components there's also activity indicator which allows you to show spinner or a loading indicator within your app
<View>
  <ActivityIndicator size="large" color="#0000ff" />
</View>;

// *, there's also a simple button allowing us to set properties like the title colour and an onPress event  that is called when button is pressed
<View>
  <Button
    title="Click Me"
    color="#841584"
    onPress={handlePress} //* whenever this button is pressed the handle press function will be called
  />
</View>;

//*but whenever you need some more advanced styling more behaviour you'll find yourself using the touchable component much more often as the offer greater flexibility.

// * now the next super important component  is called a FlatList , The FlatList is perfect for rendering long lists of items that need to be scrolled it's like the map function in react but with some extra features like optimize scroll performance and item separation the way it works is ,  we imported it from react native and then you define something such as an array of objects you want to map over Then we put it all in a <view></view> and you call it flat list, a flat list by default already accepts some props such as the data prop to which you can pass an array of data you want to map over and then a render item prop which allows you to define exactly how you want to represent each item in array,

// * for a larger list where you wanna have smooth scrolling go for the flat list Now for the smaller lists the map function will do the job there's also something known as a scroll view You can think of bed like a magic box that can hold multiple components and views providing you a scrolling container for them it's like the overflow scroll property of a dev in html allowing you to easily navigate through a list of items or large amounts of content in your app you can put it within a view hold it scroll view and then render some elements within it by using the scroll view component you can make sure that users can easily explore all the content making your app more intuitive and there's also a component which you'll find yourself using super often called safe area view which gives you some sort of a safe zone to render your apps content within without it being covered by the devices hardware features like the notch home
