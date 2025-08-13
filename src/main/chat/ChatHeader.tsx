import {
  Image,
  Modal,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Text,
  Animated,
  View,
  TouchableWithoutFeedback,
  Easing,
} from 'react-native';
import React, {FC, useRef, useState} from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import COLORS from '../../component/Colors';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
type ChatHeaderProps = {
  onPress?: (e: any) => void;
  username: string;
  onlineStatus: string;
  group: string;
  userDetail: any;
};
const ChatHeader: FC<ChatHeaderProps> = ({
  onPress,
  username,
  onlineStatus,
  group,
  userDetail,
}) => {
  const navigation = useNavigation();
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const scale = useRef(new Animated.Value(0)).current;
  const groupMenu = [
    {
      title: 'Add new member',
      icon: 'adduser',
      action: () => navigation.navigate('EditGroup', {data: userDetail}),
      //navigation.navigate('CreateGroup',{userDetail:userDetail}),
    },
    {
      title: 'Change profile image',
      icon: 'picture',
      action: () => alert('public'),
    },
    {
      title: 'Change name',
      icon: 'check',
      action: () => alert('story'),
    },
    {
      title: 'Group info',
      icon: 'info',
      action: () => onPress,
    },
  ];

  const options = [
    {
      title: 'New Group',
      icon: 'pluscircle',
      action: () => alert('hello'),
      //navigation.navigate('CreateGroup',{userDetail:userDetail}),
    },
    {
      title: 'Profile',
      icon: 'profile',
      action: () => alert('public'),
    },
    {
      title: 'Setting',
      icon: 'setting',
      action: () => alert('story'),
    },
    {
      title: 'Change password',
      icon: 'lock',
      action: () => alert('story'),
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
    <>
      <LinearGradient colors={COLORS.homeGradient} style={styles.container}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <AntDesign
            name={'arrowleft'}
            size={responsiveFontSize(3.5)}
            color={COLORS.black}
          />
        </TouchableOpacity>
        <View style={styles.profileOptions}>
          {group == 'chat' ? (
            <TouchableOpacity style={styles.profile}>
              <Image style={styles.image} source={{uri: userDetail.profile}} />
              <View style={styles.usernameAndStatus}>
                <Text style={styles.username}>{userDetail.name}</Text>

                <Text style={styles.onlineStatus}>{onlineStatus}</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={onPress} style={styles.profile}>
              <Image
                style={styles.image}
                source={{
                  uri: userDetail?.profile
                    ? userDetail?.profile
                    : 'https://static.vecteezy.com/system/resources/thumbnails/000/439/863/small/Basic_Ui__28186_29.jpg',
                }}
              />
              <View style={styles.usernameAndStatus}>
                <Text style={styles.username}>
                  {userDetail.name ? userDetail.name : 'User'}
                </Text>

                <Text
                  style={styles.onlineStatus}>{`tap here for group info`}</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.options}>
          {group != 'chat' && (
            <TouchableOpacity
              onPress={() => resizeBox(1)}
              style={{paddingHorizontal: 14}}>
              <FontAwesome
                name="ellipsis-v"
                size={responsiveFontSize(3.4)}
                color={COLORS.dark}
              />
            </TouchableOpacity>
          )}
        </View>
        <Modal
          transparent
          visible={visibleModal}
          onRequestClose={() => setVisibleModal(!visibleModal)}>
          <TouchableWithoutFeedback onPress={() => resizeBox(0)}>
            <SafeAreaView style={{flex: 1}}>
              <Animated.View
                style={[
                  styles.popup,
                  {
                    transform: [{scale}],
                  },
                ]}>
                {group == 'chat'
                  ? options.map((item, index) => (
                      <TouchableOpacity
                        style={[
                          styles.option,
                          {
                            borderBottomWidth:
                              index == options.length - 1 ? 0 : 1,
                          },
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
                    ))
                  : groupMenu.map((item, index) => (
                      <TouchableOpacity
                        style={[
                          styles.option,
                          {
                            borderBottomWidth:
                              index == options.length - 1 ? 0 : 1,
                          },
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
          </TouchableWithoutFeedback>
        </Modal>
      </LinearGradient>
      <View style={styles.headerSec} />
    </>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    // borderBottomEndRadius: 20,
    //borderBottomStartRadius: 20,
    //paddingHorizontal: 10,
    //paddingTop: 32,
    //paddingBottom: 17,
    height: responsiveHeight(15),
    flexDirection: 'row',
  },
  backButton: {
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingTop: responsiveHeight(5),
  },
  profileOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '65%',
    paddingHorizontal: 10,
    paddingTop: responsiveHeight(5),
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 4,
  },
  image: {
    height: 57,
    width: 57,
    borderRadius: 32.5,
  },
  usernameAndStatus: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  username: {
    color: COLORS.dark,
    fontSize: 18,
    fontWeight: 'bold',
  },
  onlineStatus: {
    color: COLORS.dark,
    fontSize: 16,
  },
  options: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: responsiveHeight(5),
  },
  headerSec: {
    flexDirection: 'row',
    paddingVertical: 7,
    backgroundColor: COLORS.logoColor2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },
  popup: {
    borderRadius: 8,
    borderColor: COLORS.bag10Bg,
    borderWidth: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    position: 'absolute',
    top: 78,
    right: 20,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomColor: COLORS.bag11Bg,
  },
});
