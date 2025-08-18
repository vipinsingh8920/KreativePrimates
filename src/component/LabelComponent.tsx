import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import COLORS from './Colors'
import { responsiveFontSize } from 'react-native-responsive-dimensions'

interface LabelComponentProps{
  name:string
}

const LabelComponent:FC<LabelComponentProps> = ({name}) => {
  return (
    <View style={{marginVertical:10}}>
      <Text style={{
        color:COLORS.black,
        fontSize:responsiveFontSize(2.3),
        fontWeight:'600'
        }}>{name}</Text>
    </View>
  )
}

export default LabelComponent

const styles = StyleSheet.create({})