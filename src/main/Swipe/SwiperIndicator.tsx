import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Dimensions,
  Modal,
  TouchableOpacity,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import COLORS from '../../component/Colors';
import {useDispatch} from 'react-redux';
import {hideSwiperOption} from '../../redux/action';
import {AsyncGet} from '../../lib/AsyncGetSet';

const {height} = Dimensions.get('window');

const SwipeIndicator = ({direction = 'up', margin, setToggle, toggle}) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current; // 👈 For pulse animation

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Arrow swipe animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: direction === 'up' ? -50 : 50,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Pulse animation for OK button
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const dispatch = useDispatch();

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={{flex: 1, backgroundColor: 'rgba(19, 11, 11, 0.8)'}}>
        <View style={[styles.container, {top: margin ? '73%' : '15%'}]}>
          {toggle == '1' && (
            <TouchableOpacity
              style={{
                marginTop: responsiveHeight(-10),
                marginBottom: responsiveHeight(5),
              }}
              onPress={() => {
                setVisible(false), dispatch(hideSwiperOption());
              }}>
              <Animated.View
                style={[styles.okbtn, {transform: [{scale: scaleAnim}]}]}>
                <Text style={{color: COLORS.black}}>Ok</Text>
              </Animated.View>
            </TouchableOpacity>
          )}

          <Animated.View style={{transform: [{translateY}]}}>
            {!margin && (
              <Text style={styles.text}>
                Swipe {direction} to Accept Profile
              </Text>
            )}

            <Text
              style={[
                styles.arrow,
                {
                  marginTop: responsiveHeight(0),
                },
              ]}>
              {direction === 'up' ? '👆' : '👇'}
            </Text>
            {margin && (
              <Text style={styles.text}>
                Swipe {direction} to Reject Profile
              </Text>
            )}
          </Animated.View>
          {toggle == '0' && (
            <TouchableOpacity
              onPress={() => {
                setToggle(1);
              }}>
              <Animated.View
                style={[styles.okbtn, {transform: [{scale: scaleAnim}]}]}>
                <Text style={{color: COLORS.black}}>Ok</Text>
              </Animated.View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default SwipeIndicator;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
    height: responsiveHeight(20),
    width: responsiveWidth(70),
  },
  arrow: {
    fontSize: responsiveFontSize(8),
    // marginLeft: responsiveWidth(10),
    alignSelf: 'center',
  },
  text: {
    fontSize: 14,
    color: '#fff',
  },
  okbtn: {
    height: responsiveHeight(4),
    width: responsiveWidth(15),
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: responsiveWidth(1),
    marginLeft: responsiveWidth(65),
    marginTop: responsiveHeight(1),
  },
});