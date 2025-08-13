import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {FC} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import COLORS from './Colors';
import {
  responsiveFontSize,
  responsiveScreenWidth,
} from 'react-native-responsive-dimensions';

interface ButtonProps {
  label?: string;
  onPress?: (e: any) => void;
}

const Button: FC<ButtonProps> = ({label, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <LinearGradient
        style={{
          width: '100%',
          height: 45,
          borderRadius: 7,
          justifyContent: 'center',
          alignItems: 'center',
        }}
        colors={COLORS.homeGradient}>
        <Text style={{fontSize: responsiveFontSize(2.7), fontWeight: 'bold'}}>
          {label}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({});
