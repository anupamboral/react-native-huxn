import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RandomNumber from "../components/RandomNumber";
import { NumberProvider } from "../contexts/RandomNumberContext";
import AddRandomNumber from "../components/AddRandomNumber";
import WithCustomHook from "../components/withCustomHook";
import MyForm from "../components/MyForm";
// import Counter from "../components/Counter";
// import TodoWithUseReducer from "../components/TodoWithUseReducer";
// import UserProfileApp from "../components/UserProfile";
// import RandomUserComponent from "../components/RandomUser";
// import SeafoodMeals from "../components/SeaFoodMeals";
// import TodoList from "../components/todoList";
// import DataFetching from "../components/DataFectching";
// import ColorPicker from "../components/ColorPicker";
// import WeatherApp from "../components/Weather";
// import ToggleButton from "../components/ToggleButton";
// import SharingState from "../components/SharingState";
// import UpdateObject from "../components/UpdateObject";
// import UpdateArray from "../components/UpdateArray";
// import WithState from "../components/WithState";
// import TernaryOperator from "../components/TernaryOperator";
// import ConditionalStatement from "../components/ConditionalStatement";
// import AndOperator from "../components/AndOperator";
// import Product from "../components/Product";
// import ParentComponent from "../components/ParentComponent";
// import HugeComponent from "../components/HugeComponent";
// import ArrayOfObjects from "../components/ArrayOfObjects";
// import ExternalStylingComponent from "../components/ExternalStylingComponent";
// import CarComponent from "../components/CarComponent";
// import ListData from "../components/ListData";
// import UserCard from "../components/UserCard";
// import DynamicComponent from "../components/DynamicComponent";
// import PressableButtons from "../components/PressableButtons";
// import Greet from "../components/Greeting";
// import ImagesComponent from "../components/ImagesComponent";

const Index = () => {
  /* const products = [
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
  ];*/

  return (
    <SafeAreaView>
      <View style={{ padding: 10 }}>
        {/* <Greet />
        <PressableButtons />
        <ImagesComponent/> 
        <UserCard />
        <DynamicComponent/>
         <CarComponent />
         <InlineStylingComponent />
        <InternalStylingComponent />
        <ExternalStylingComponent />
        <ListData/>
        <ArrayOfObjects />
        <HugeComponent/>
       <ParentComponent/>
        */}
        {/* <FlatList
          data={products}
          renderItem={({ item }) => (
            <Product
              name={item.productName}
              image={item.productImage}
              price={item.productPrice}
              description={item.productDescription}
              isFeatured={item.isFeatured}
            />
          )}
        />*/}
        {/* <ConditionalStatement /> */}
        {/* <AndOperator/> */}
        {/* <TernaryOperator /> */}
        {/* <WithState/> */}
        {/* <UpdateArray /> */}
        {/* <UpdateObject/> */}
        {/* <SharingState/> */}
        {/* <ToggleButton/> */}
        {/* <WeatherApp/> */}
        {/* <ColorPicker/> */}
        {/* <TodoList/> */}
        {/* <DataFetching/> */}
        {/* <SeafoodMeals/> */}
        {/* <RandomUserComponent/> */}
        {/* <Counter/> */}
        {/* <TodoWithUseReducer/> */}
        {/* <UserProfileApp/> */}

        {/* <UserProvider>
          <ComponentD/>
        </UserProvider> */}

        {/* <NumberProvider>
          <RandomNumber />
          <AddRandomNumber/>
        </NumberProvider> */}
        {/* <WithCustomHook/> */}
        <MyForm/>
      </View>
    </SafeAreaView>
  );
};

//! SafeAreaView :- it is a component that renders content within the safe area boundaries of a device. It is used to ensure that the content is not overlapped by notches,status bars or other screen decorations.

export default Index;
