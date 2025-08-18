import { StyleSheet, Text, View } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack'; 
import React from 'react'
import LoginScreen from '../auth/LoginScreen'
import RegisterScreen from '../auth/RegisterScreen';
import ForgotScreen from '../auth/ForgotScreen';
import OtpScreen from '../auth/OtpScreen';
import NewPasswordScreen from '../auth/NewPasswordScreen';
import { RootStackParamList } from '../component/RootStackParamList';

const NativeStack = createStackNavigator<RootStackParamList>();

const AuthNavigation = () => {
  return (
    <NativeStack.Navigator 
        screenOptions={{
            headerShown:false
        }}
        >
     <NativeStack.Screen name="LoginScreen" component={LoginScreen} />
     <NativeStack.Screen name="RegisterScreen" component={RegisterScreen} />
     <NativeStack.Screen name="ForgotScreen" component={ForgotScreen} />
     <NativeStack.Screen name="OtpScreen" component={OtpScreen} />
     <NativeStack.Screen name="NewPasswordScreen" component={NewPasswordScreen} />
     
    </NativeStack.Navigator>        
  )
}

export default AuthNavigation

const styles = StyleSheet.create({})