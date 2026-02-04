import {  Text } from 'react-native'
import React from 'react'

//* valid pass component
const ValidPassword=()=> <Text>Valid Password</Text>
const InvalidPassword=()=> <Text>Invalid Password</Text>

//* conditional function
const Password = ({ isValid }:{isValid:boolean}) => {
  /** when prop value is true return  valid password component otherwise return invalid password component*/
  if (isValid) {
   return <ValidPassword/>
  }

  return <InvalidPassword/>
}
const ConditionalStatement = () => {
  return <Password isValid={true } />
}

export default ConditionalStatement