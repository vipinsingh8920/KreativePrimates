import {
  StyleSheet,
  TouchableOpacity,
  Text,
  TextInput,
  View,
  ScrollView,
} from 'react-native';
import React, {FC, useEffect, useRef, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {title} from './homepage/Fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from './Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import CheckBox from './CheckBox';
import {RadioBox} from './TextBox/AuthTextBox';
import {getData} from '../lib/axios';
interface HeaderProps {
  allUser: any;
  name: string;
  setAllUser: (e: any) => void;
  search: string;
  setSearch: (e: any) => void;
  searchFunction: () => void;
}
const Header2: FC<HeaderProps> = ({
  allUser,
  name,
  setAllUser,
  search,
  setSearch,
  searchFunction,
}) => {
  const navigation = useNavigation();
  const refRBSheet: any = useRef();
  const [union_select, setUnionSelect] = useState<string>('all');
  const [showSearch, setShowSearch] = useState(false);
  const [title_2, setTitleData] = useState<any>([]);

  async function getUserTitle() {
    const getUserTitle = await getData('user-title-search');
    setTitleData([{label: 'All', value: 'all'}, ...getUserTitle.data]);
  }
  useEffect(() => {
    getUserTitle();
  }, []);

  return (
    <>
      <LinearGradient colors={COLORS.homeGradient} style={styles.headerMain}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: 45,
            marginHorizontal: 10,
          }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{flexDirection: 'row', marginTop: 10}}>
            <AntDesign name={'arrowleft'} size={30} color={COLORS.black} />
            <Text style={[title, {marginLeft: 14}]}>{name}</Text>
          </TouchableOpacity>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={() => refRBSheet.current.open()}
              style={{
                flexDirection: 'row',
                marginTop: 20,
                marginRight: 7,
                alignItems: 'center',
              }}>
              <AntDesign
                name="filter"
                size={responsiveFontSize(2.8)}
                color={'#000000'}
              />
            </TouchableOpacity>
            <View style={{margin: 5}} />
            <TouchableOpacity
              onPress={() => setShowSearch(!showSearch)}
              style={{
                flexDirection: 'row',
                marginTop: 20,
                alignItems: 'center',
              }}>
              <Icon
                name={showSearch ? 'close' : 'search'}
                size={responsiveFontSize(2.8)}
                color={'#000000'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {showSearch && (
          <View
            style={{
              width: '100%',
              marginTop: 5,
              height: 45,
              borderRadius: 8,
              backgroundColor: COLORS.white,
              borderColor: COLORS.dark,
              borderWidth: 1,
              marginBottom: 20,
              justifyContent: 'space-around',
              alignItems: 'center',
              flexDirection: 'row',
            }}>
            <TouchableOpacity
              onPress={() => searchFunction()}
              style={{
                width: 40,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Icon name="search" color={COLORS.dark} size={25} />
            </TouchableOpacity>
            <View>
              <TextInput
                placeholder="Enter name,email..."
                onChangeText={search => setSearch(search)}
                value={search}
                placeholderTextColor={COLORS.dark}
                style={styles.textBox}
              />
            </View>
            <TouchableOpacity
              onPress={() => setShowSearch(!showSearch)}
              style={{
                width: 40,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {search && <Icon name="close" color={COLORS.dark} size={25} />}
            </TouchableOpacity>
          </View>
        )}

        <RBSheet
          height={responsiveHeight(35)}
          closeOnPressMask={true}
          ref={refRBSheet}
          draggable={true}
          dragOnContent={true}
          closeOnPressBack={true}
          customStyles={{
            wrapper: {
              backgroundColor: COLORS.transprant,
            },
            draggableIcon: {
              backgroundColor: COLORS.black,
            },
            container: {
              backgroundColor: COLORS.light,
              borderTopLeftRadius: responsiveWidth(2),
              borderTopRightRadius: responsiveWidth(2),
              borderColor: COLORS.dark,
              borderWidth: responsiveWidth(0.3),
            },
          }}>
          <ScrollView>
            <RadioBox
              radio_props={title_2}
              formHorizontal={false}
              value={union_select}
              setValue={setUnionSelect}
            />
          </ScrollView>
        </RBSheet>
      </LinearGradient>
      <View style={styles.headerSec} />
    </>
  );
};

export default Header2;

const styles = StyleSheet.create({
  headerMain: {
    //borderBottomEndRadius: 20,
    //borderBottomStartRadius: 20,
    //paddingHorizontal: 10,
    //paddingTop: 22,
    //paddingBottom: 10,
    height:responsiveHeight(10)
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
  textBox: {
    color: COLORS.dark,
    width: responsiveWidth(70),
  },
});
