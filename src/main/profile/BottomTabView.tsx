import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Ionic from 'react-native-vector-icons/Ionicons';
import {responsiveHeight } from 'react-native-responsive-dimensions';
import VideoPost from './VideoPost';
import ImagePost from './ImagePost';
import COLORS from '../../component/Colors';

const BottomTabView = () => {

  const Tab = createMaterialTopTabNavigator();


  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarStyle: {backgroundColor:COLORS.lightGray},
        tabBarShowLabel: false,
        tabBarIndicatorStyle: {
          backgroundColor: COLORS.lightGray,
          height: responsiveHeight(0.6),
        },
        tabBarIcon: ({focused, colour}) => {
          let iconName;

          if (route.name === 'ImagePost') {
            iconName = focused ? 'images' : 'images';
            colour = focused ? '#4f555f' : COLORS.gray;
          }
         else if (route.name === 'VideoPost') {
            iconName = focused ? 'play-circle' : 'play-circle-outline';
            colour = focused ? '#4f555f' : COLORS.gray;
          }

          return <Ionic name={iconName} color={colour} size={22} />;
        },
      })}>

      <Tab.Screen name="ImagePost" component={ImagePost} />
      <Tab.Screen name="VideoPost" component={VideoPost} />

    </Tab.Navigator>
  );
};

export default BottomTabView;