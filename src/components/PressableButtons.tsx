import { View, Text, Pressable } from 'react-native'
import React from 'react'

const PressableButtons = () => {
  return (
    <View>
      
      {/* Pressable is a Core Component wrapper that can detect various stages of press interactions on any of its defined children. It is like a button component with advance functionality  like TouchableOpacity */}
      {/*
      * onPress:-Function that is called when the component is pressed.Requires.
     
     onPressIn:-Function that is called when a press gesture starts

onPressOut:-Function that is called when the press gesture ends or cancelled.

onLongPress:-Function that is called when a long press  is detected.
*/}
      <Pressable onPress={() => console.log("pressable pressed - onPress")}>
        <Text
          style={{
            color: "blue",
            marginTop: 10,
            borderColor: "black",
            borderWidth: 1,
            padding: 5,
            borderRadius: 5,
            margin: 5,
          }}
        >
          I am pressable! onPress
        </Text>
      </Pressable>

      <Pressable onPressIn={() => console.log("pressable pressed - onPressIn")}>
        <Text
          style={{
            color: "green",
            marginTop: 10,
            borderColor: "black",
            borderWidth: 1,
            padding: 5,
            borderRadius: 5,
            margin: 5,
          }}
        >
          I am pressable! onPressIn
        </Text>
      </Pressable>

      <Pressable
        onPressOut={() => console.log("pressable pressed - onPressOut")}
      >
        <Text
          style={{
            color: "purple",
            marginTop: 10,
            borderColor: "black",
            borderWidth: 1,
            padding: 5,
            borderRadius: 5,
            margin: 5,
          }}
        >
          I am pressable! onPressOut
        </Text>
      </Pressable>

      <Pressable
        onLongPress={() => console.log("pressable pressed - onLongPress")}
      >
        <Text
          style={{
            color: "orange",
            marginTop: 10,
            borderColor: "black",
            borderWidth: 1,
            padding: 5,
            borderRadius: 5,
            margin: 5,
          }}
        >
          I am pressable! onLongPress
        </Text>
      </Pressable>
    </View>
  )
}

export default PressableButtons;