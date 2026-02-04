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