import React, {useRef, useState} from 'react';
import {StyleSheet, View, Text, Pressable, Platform} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import PagerView from 'react-native-pager-view';
import Icon from 'react-native-vector-icons/Ionicons';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import HomeScreen from '../../main/HomeScreen';
import PostJob from '../../main/Jobs/PostJob/PostJob';
import AllJobs from '../../main/Jobs/ViewJob/AllJobs';
import LinearGradient from 'react-native-linear-gradient';
import COLORS from '../../component/Colors';
import PostedJobs from '../../main/Jobs/PostedJobs/PostedJobs';

const AnimatedIcon = ({name, color, size, focused, label, onPress}) => {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: withSpring(focused ? 1.2 : 1)}],
  }));


  return (
    <View style={{height: 'auto', alignItems: 'center'}}>
      <Pressable
        onPress={onPress}
        android_ripple={{
          color: 'rgba(255,255,255,0.3)',
          borderless: true,
          radius: responsiveWidth(8),
        }}
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        style={({pressed}) => [
          styles.iconContainer,
          styles.activeBackground,
          {paddingHorizontal: focused ? 12 : 6},
          pressed && {backgroundColor: 'rgba(255,255,255,0.2)'},
        ]}>
        <Animated.View style={animatedStyle}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              height: responsiveHeight(3.5),
              width: responsiveWidth(7),
              backgroundColor: focused ? '#3db141ff' : '#fff',
              borderRadius: responsiveWidth(7),
            }}>
            <Icon name={name} size={size} color={focused ? '#fff' : color} />
          </View>
        </Animated.View>
        {focused && (
          <Text style={[styles.label, {color: focused ? '#fff' : color}]}>
            {label}
          </Text>
        )}
      </Pressable>
      {focused && (
        <View
          style={{
            height: 3,
            width: 66,
            backgroundColor: '#fff',
            marginTop: 3,
            marginBottom: -3,
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          }}></View>
      )}
    </View>
  );
};

export default function BottomNav({navigation}) {
  const pagerRef = useRef(null);
  const [pageIndex, setPageIndex] = useState(0);

  const screens = [
    {name: 'Home', component: <HomeScreen navigation={navigation} />},
    {name: 'PostJob', component: <PostJob navigation={navigation} pageIndex={pageIndex}/>},
    {
      name: 'AllJobs',
      component: <AllJobs navigation={navigation} pageIndex={pageIndex} />,
    },
    {
      name: 'PostedJobs',
      component: <PostedJobs navigation={navigation} pageIndex={pageIndex} />,
    },
  ];

  return (
    <View style={{flex: 1}}>
      <PagerView
        ref={pagerRef}
        style={{flex: 1}}
        initialPage={0}
        onPageSelected={e => setPageIndex(e.nativeEvent.position)}>
        {screens?.map((screen, idx) => (
          <View key={idx} style={{flex: 1}}>
            {screen.component}
          </View>
        ))}
      </PagerView>

      <LinearGradient style={styles.tabBar} colors={COLORS.homeGradient}>
        {screens?.map((screen, idx) => {
          const focused = pageIndex === idx;
          let iconName = 'home-outline';
          if (screen.name === 'PostJob') iconName = 'add-circle-outline';
          else if (screen.name === 'AllJobs') iconName = 'briefcase-outline';
          else if (screen.name === 'PostedJobs')
            iconName = 'document-text-outline';
          return (
            <AnimatedIcon
              key={idx}
              name={iconName}
              label={screen.name}
              size={20}
              color="#777"
              focused={focused}
              onPress={() => pagerRef.current.setPage(idx)}
            />
          );
        })}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingVertical: 4,
    borderRadius: 20,
  },
  activeBackground: {
    backgroundColor: '#72c975ff',
  },
  label: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#76b344ff',
    borderRadius: responsiveWidth(100),
    height: 50,
    position: 'absolute',
    bottom: Platform.OS == 'ios' ? 20 : 10,
    left: 10,
    right: 10,
  },
});



