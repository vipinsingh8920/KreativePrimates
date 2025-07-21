import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {FC, useState} from 'react';
import {greytext} from './Fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from '../Colors';


interface headerTabProps {
  title?: string;
  icon?:any;
  setActive:(e : any) => void;
  active:any,
}

const HeaderTab:FC<headerTabProps> = ({title,icon,setActive,active
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.Hbtn,
        {
          backgroundColor:
           active === title ? '#fbf3e6' : COLORS.secondary,
        },
      ]}
      onPress={() => setActive(title)}>
      <View style={{flexDirection:'row'}}>
        <Icon name={icon} size={20} color={'#000000'} />
        {active === title ? 
       
          <Text style={[greytext, {color: '#000000', fontWeight: 'bold',marginLeft:2}]}>
            {title}
          </Text>
       
        : 
        null}
      </View>
    </TouchableOpacity>
  );
};

export default HeaderTab;

const styles = StyleSheet.create({
  Hbtn: {
    padding:5,
    borderRadius: 20,
  },
});
