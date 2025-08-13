import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import COLORS from '../component/Colors'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../component/RootStackParamList';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { AsyncGet } from '../lib/AsyncGetSet';
import { addToken } from '../redux/action';


interface CheckCredentailsScreenProps{
    navigation:StackNavigationProp<RootStackParamList,'CheckCredentailsScreen'>
}

const CheckCredentailsScreen = ({navigation}:CheckCredentailsScreenProps) => {
   const dispatch = useAppDispatch();
  useEffect(()=>{
    (async()=>{
       await dispatch(addToken())
       const userString = await AsyncGet('userDetail','array');
       if(userString){
         navigation.reset({
           index:0,
           routes:[{name:'MainNavigation'}],
         });
       }else{
         navigation.reset({
           index:0,
           routes:[{name:'AuthNavigation'}],
         });
       }
    })();
  },[]);

  return (
    <View style={{flex:1,
        justifyContent:'center',
        alignItems:'center',}}>
     <ActivityIndicator size={"large"} color={COLORS.primary} />
    </View>
  )
}

export default CheckCredentailsScreen

const styles = StyleSheet.create({})