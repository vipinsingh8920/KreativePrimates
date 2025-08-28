import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Animated,
  View,
  Easing,
  Modal,
  SafeAreaView,
  Platform,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {
  greytext,
  heading,
  headingbold,
  title,
} from '../component/homepage/Fonts';
import COLORS from '../component/Colors';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import HeaderTab from '../component/homepage/HeaderTab';
import Feed from '../component/homepage/Feed';
import Notifications from '../component/homepage/Notif';
import Chat from '../component/homepage/Chat';
import Setting from '../component/homepage/Setting';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../component/RootStackParamList';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';

interface HomeScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'HomeScreen'>;
}

const HomeScreen = ({navigation}: HomeScreenProps) => {
  const date = new Date();
  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const [active, setActive] = useState('Feed');

  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const scale = useRef(new Animated.Value(0)).current;
  const options = [
    {
      title: 'New Group',
      icon: 'pluscircle',
      action: () => navigation.navigate('CreateGroup'),
    },
    {
      title: 'Profile',
      icon: 'profile',
      action: () => navigation.navigate('MyProfileScreen'),
    },
    {
      title: 'Setting',
      icon: 'setting',
      action: () => navigation.navigate('SettingScreen'),
    },
    {
      title: 'Change password',
      icon: 'lock',
      action: () => navigation.navigate('ChangePassword'),
    },
  ];
  function resizeBox(to: number) {
    to === 1 && setVisibleModal(true);
    Animated.timing(scale, {
      toValue: to,
      useNativeDriver: true,
      duration: 200,
      easing: Easing.linear,
    }).start(() => to === 0 && setVisibleModal(false));
  }

  return (
    <View style={{backgroundColor: COLORS.logoColor2}}>
      <LinearGradient colors={COLORS.homeGradient} style={styles.headerMain}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop:Platform.OS==='ios'? 45:10,
            marginHorizontal: 10,
          }}>
          <View>
            {active === 'Feed' ? (
              <>
                <Text style={greytext}>Today</Text>
                <Text style={title}>
                  {date.getDate() +
                    ' ' +
                    monthNames[date.getMonth()] +
                    ', ' +
                    date.getFullYear()}
                </Text>
              </>
            ) : null}
            {active === 'Connections' ? (
              <Text style={[title, {marginTop: 10}]}>Connections</Text>
            ) : null}
            {active === 'Notifications' ? (
              <Text style={[title, {marginTop: 10}]}>Notifications</Text>
            ) : null}
            {active === 'Setting' ? (
              <Text style={[title, {marginTop: 10}]}>Setting</Text>
            ) : null}
          </View>
          {active === 'Connections' ? (
            <TouchableOpacity
              onPress={() => resizeBox(1)}
              style={{paddingHorizontal: 14, marginTop: 15}}>
              <FontAwesome
                name="ellipsis-v"
                size={responsiveFontSize(3.4)}
                color={COLORS.dark}
              />
            </TouchableOpacity>
          ) : (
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
        <View style={styles.headerTabs}>
          <HeaderTab
            title="Feed"
            icon={'compass-outline'}
            setActive={setActive}
            active={active}
          />
          <HeaderTab
            title="Connections"
            icon={'chatbubble-outline'}
            setActive={setActive}
            active={active}
          />
          <TouchableOpacity
            style={{
              padding: 5,
              borderRadius: 20,
              backgroundColor: COLORS.secondary,
            }}
            onPress={() => navigation.navigate('ReelsScreen')}>
            <View style={{flexDirection: 'row'}}>
              <Icon name="film-outline" size={20} color={'#000000'} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 5,
              borderRadius: 20,
              backgroundColor: COLORS.secondary,
            }}
            onPress={() => navigation.navigate('SettingScreen')}>
            <View style={{flexDirection: 'row'}}>
              <Icon name="settings-outline" size={20} color={'#000000'} />
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {active === 'Feed' ? <Feed /> : null}
      {active === 'Connections' ? <Chat /> : null}
      {active === 'Notifications' ? <Notifications /> : null}
      {active === 'Setting' ? <Setting /> : null}

      <Modal
        transparent
        visible={visibleModal}
        onRequestClose={() => setVisibleModal(!visibleModal)}>
        <SafeAreaView onTouchStart={() => resizeBox(0)} style={{flex: 1}}>
          <Animated.View
            style={[
              styles.popup,
              {
                transform: [{scale}],
              },
            ]}>
            {options?.map((item, index) => (
              <TouchableOpacity
                style={[
                  styles.option,
                  {borderBottomWidth: index == options.length - 1 ? 0 : 1},
                ]}
                key={index}
                onPress={item.action}>
                <Text style={{color: 'black'}}>{item.title}</Text>
                <AntDesign
                  name={item.icon}
                  style={{marginLeft: 10}}
                  size={responsiveFontSize(2.3)}
                  color={COLORS.bag10Bg}
                />
              </TouchableOpacity>
            ))}
          </Animated.View>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  headerMain: {
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
    //paddingHorizontal: 10,
    //paddingTop: 22,
    paddingBottom: 10,
  },

  headerTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 5,
    marginVertical: 20,
    paddingHorizontal: 5,
  },
  popup: {
    borderRadius: 8,
    borderColor: COLORS.bag10Bg,
    borderWidth: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    position: 'absolute',
    top: 80,
    right: 25,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomColor: COLORS.bag11Bg,
  },
});
