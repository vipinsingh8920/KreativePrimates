import { StyleSheet, Text, View } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack'; 
import React from 'react'
import AuthNavigation from './AuthNavigation';
import { RootStackParamList } from '../component/RootStackParamList';
import MainNavigation from './MainNavigation';
import CheckCredentailsScreen from './CheckCredentailsScreen';
const NativeStack = createStackNavigator<RootStackParamList>();


const RootNavigation = () => {
  return (
    <NativeStack.Navigator 
        screenOptions={{
            headerShown:false
        }}
        >
       <NativeStack.Screen name="CheckCredentailsScreen" component={CheckCredentailsScreen} />
       <NativeStack.Screen name="AuthNavigation" component={AuthNavigation} />                    
       <NativeStack.Screen name="MainNavigation" component={MainNavigation} />                    
       
    </NativeStack.Navigator>        
  )
}

export default RootNavigation

const styles = StyleSheet.create({})
