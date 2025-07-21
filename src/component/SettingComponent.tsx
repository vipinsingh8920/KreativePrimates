import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, memo } from 'react'
import COLORS from './Colors'
import { responsiveFontSize } from 'react-native-responsive-dimensions'


interface SettingComponentProps{
   icon:any,
   name:string,
   onPress ?: (e : any) => void,
}

const SettingComponent:FC<SettingComponentProps> = ({icon,name,onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={{justifyContent:'center',alignItems:'center'}}>
        {icon}
      </View>
      <View style={{marginLeft:20,justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:COLORS.black,fontSize:responsiveFontSize(2.3),fontWeight:"600"}}>{name}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default memo(SettingComponent)

const styles = StyleSheet.create({
    container:{
       marginHorizontal:10,
       flexDirection:'row',
       marginVertical:7
    }
})