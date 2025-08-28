import {StyleSheet, TouchableOpacity, Text, View, Platform} from 'react-native';
import React, {FC} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {title, greytext} from './homepage/Fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from './Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useNavigation} from '@react-navigation/native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
interface HeaderProps {
  name: string;
  search: boolean;
  back: boolean;
  modal: boolean;
  setSheetOpen: (open: boolean) => void;
}
const Header: FC<HeaderProps> = ({name, search, back, modal, setSheetOpen}) => {
  const navigation = useNavigation();
  return (
    <>
      <LinearGradient colors={COLORS.homeGradient} style={styles.headerMain}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: Platform.OS === 'ios' ? 45 : 5,
            paddingHorizontal: 10,
          }}>
          {back ? (
            <View style={{flexDirection: 'row', marginTop: 10}}>
              <Text style={[title, {marginLeft: 14}]}>{name}</Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => {
                modal ? setSheetOpen(false) : navigation.goBack();
              }}
              style={{flexDirection: 'row', marginTop: 10}}>
              <AntDesign name={'arrowleft'} size={30} color={COLORS.black} />
              <Text style={[title, {marginLeft: 14}]}>{name}</Text>
            </TouchableOpacity>
          )}

          {/* <TouchableOpacity onPress={() => navigation.openDrawer()} style={{flexDirection:'row',marginTop: 20,marginRight:7,alignItems:'center'}}>
             <FontAwesome name="navicon" size={responsiveFontSize(2.7)} color={'#000000'} />
          </TouchableOpacity> */}
          {search ? null : (
            <TouchableOpacity
              onPress={() => navigation.navigate('SearchScreen')}
              style={{
                flexDirection: 'row',
                marginTop: 20,
                alignItems: 'center',
              }}>
              <Icon name="search" size={20} color={'#000000'} />
              <Text style={[greytext, {color: '#000000', fontWeight: 'bold'}]}>
                Search
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>
      <View style={styles.headerSec} />
    </>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerMain: {
    //borderBottomEndRadius: 20,
    // borderBottomStartRadius: 20,
    //paddingHorizontal: 10,
    //paddingTop: 22,
    ///paddingBottom: 10,
    height: responsiveHeight(10),
  },
  headerSec: {
    flexDirection: 'row',
    paddingVertical: 7,
    backgroundColor: COLORS.logoColor2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },
  headerTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 5,
    marginVertical: 20,
  },
});
