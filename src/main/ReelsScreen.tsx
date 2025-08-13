import React from 'react';
import {View, Text, Dimensions, SafeAreaView, TouchableOpacity} from 'react-native';
import ReelsComponent from './Reels/ReelsComponent';
import COLORS from '../component/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';

const Reels = () => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;
  const navigation=useNavigation()

  return (
    <View
      style={{
        width: windowWidth,
        height: windowHeight,
        position: 'relative',
        backgroundColor: COLORS.white,
      }}>
      <SafeAreaView
        style={{
          marginHorizontal:13,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          flexDirection: 'row',
          justifyContent: 'space-between',
          zIndex: 1,
        }}>
          <TouchableOpacity 
          onPress={()=>navigation.goBack()} 
          style={{
            width:40,
            height:40,
            marginTop:7,
            borderRadius:20,
            justifyContent:'center',
            alignItems:'center',
            elevation:10,
          backgroundColor:COLORS.white}}>
          <AntDesign name={"arrowleft"}
                      size={30}
                      color={COLORS.black} 
                      
                      />
          </TouchableOpacity>
        
      </SafeAreaView>
      <ReelsComponent />
    </View>
  );
};

export default Reels;