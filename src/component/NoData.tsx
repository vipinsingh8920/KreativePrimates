import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const NoData = () => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Image
        // source={{
        //   uri: 'https://t3.ftcdn.net/jpg/12/74/73/54/360_F_1274735479_lb1pGV4eH5L08zH9tFb7MBH6GBliA8B9.jpg',
        // }}
        source={require('../assets/nodata.png')}
        style={{
          height: responsiveHeight(20),
          width: responsiveWidth(50),
          marginTop: responsiveHeight(-10),
        }}
        resizeMode="contain"
      />
    </View>
  );
};

export default NoData;

const styles = StyleSheet.create({});
