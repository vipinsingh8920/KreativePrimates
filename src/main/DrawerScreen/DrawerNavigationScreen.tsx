import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import CustomDrawer from './CustomDrawer';
import HomeScreen from '../HomeScreen';
import COLORS from '../../component/Colors';
import SearchScreen from '../search/SearchScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

const Drawer = createDrawerNavigator();

const DrawerNavigationScreen = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveBackgroundColor: COLORS.logoColor2,
        drawerActiveTintColor: '#fff',
        drawerInactiveTintColor: '#fff',
        drawerLabelStyle: {
          marginLeft: -20,
          fontWeight:'700',
          fontSize: responsiveFontSize(2),
          color:COLORS.black
        },
      }}>
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerIcon: () => (
            <Ionicons name="home" size={responsiveFontSize(2.5)} color={COLORS.black} />
          ),
        }}
      />
      <Drawer.Screen
        name="Search"
        component={SearchScreen}
        options={{
          drawerIcon: () => (
            <Ionicons name="search-sharp" size={responsiveFontSize(2.5)} color={COLORS.black} />
          ),
        }}
      />
    </Drawer.Navigator>
  )
}

export default DrawerNavigationScreen

const styles = StyleSheet.create({})