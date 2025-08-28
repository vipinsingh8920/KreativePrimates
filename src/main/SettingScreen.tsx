import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Alert,
  Pressable,
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Switch,
  Image,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import FeatherIcon from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import COLORS from '../component/Colors';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {RootStackParamList} from '../component/RootStackParamList';
import Header from '../component/Header';
import Modal from 'react-native-modal';
import {TextField} from '../component/TextBox/AuthTextBox';
import Button from '../component/Button';
import {showError, showSuccess} from '../component/showMessage';
import {AsyncRemove} from '../lib/AsyncGetSet';
import {useNavigation} from '@react-navigation/native';
import {getData, postData} from '../lib/axios';
import Loader from '../component/Loader';
import {useAppSelector} from '../redux/hooks';
import Feather from 'react-native-vector-icons/Feather';

interface SettingScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'SettingScreen'>;
}

export default function SettingScreen({navigation}: SettingScreenProps) {
  const [totalNoti, setTotalNoti] = useState<number>(0);
  const [isloading, setIsLoading] = useState<boolean>(false);

  const {userData}: any = useAppSelector(state => state.user);
  const [userProfile, setUserProfile] = useState<string>(
    userData.user.user_detail.profile_img,
  );
  const [userName, setUserName] = useState<string>(
    userData.user.user_detail.userName,
  );
  const [showTitle, setShowTitle] = useState<string>(
    userData.user.user_detail.showTitle,
  );
  const [showDepartMent, setshowDepartMent] = useState<string>(
    userData.user.user_detail.showDepartment,
  );
  const [form, setForm] = useState({
    darkMode: false,
  });
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  const countNotification = async () => {
    const totalNotification: any = await getData('notification-count');
    setTotalNoti(totalNotification.data.notification);
    setEmailNotifications(
      totalNotification.data.email_notification == 1 ? false : true,
    );
    setPushNotifications(
      totalNotification.data.push_notification == 1 ? false : true,
    );
  };
  useEffect(() => {
    countNotification();
  }, []);

  const EmailNotificationActiveOrNot = async (type: boolean) => {
    setIsLoading(true);
    await getData(`email-notification?emailNotifications=${type ? 0 : 1}`);
    setIsLoading(false);
    setEmailNotifications(type);
    if (type) {
      showSuccess('Your email notification has been activated.');
    } else {
      showError(
        'Your email notification has been deactivated. You will not get any email.',
      );
    }
  };
  const PushNotificationActiveOrNot = async (type: boolean) => {
    setIsLoading(true);
    await getData(`push-notification?pushNotifications=${type ? 0 : 1}`);
    setIsLoading(false);
    setPushNotifications(type);
    if (type) {
      showSuccess('Your push notification has been activated.');
    } else {
      showError(
        'Your push notification has been deactivated. You will not get any push notification.',
      );
    }
  };

  const [email, setEmail] = useState<string>();
  const [accountDeleteModal, setAccountDeleteModal] = useState<boolean>(false);

  const LogoutAccount = async () => {
    await AsyncRemove('userDetail');
    navigation.reset({
      index: 0,
      routes: [{name: 'AuthNavigation'}],
    });
  };

  const UserLogout = () => {
    Alert.alert(
      'Logout',
      'Do you want to logout your account?',
      [
        {
          text: 'Yes',
          onPress: () => LogoutAccount(),
        },
        {
          text: 'No',
          onPress: () => console.log('OK Pressed'),
        },
      ],
      {cancelable: false},
    );
  };

  const AccountDelete = async () => {
    try {
      setIsLoading(true);
      const results = await postData('account-delete', {email});
      if (results.status) {
        showSuccess(results.message);
        setAccountDeleteModal(false);
        await AsyncRemove('userDetail');
        navigation.reset({
          index: 0,
          routes: [{name: 'AuthNavigation'}],
        });
        setEmail('');
      } else {
        showError(results.message);
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };
  const AccountDeleteConfirm = () => {
    Alert.alert(
      'Account delete',
      'Do you want to delete your account?',
      [
        {
          text: 'Yes',
          onPress: () => AccountDelete(),
        },
        {
          text: 'No',
          onPress: () => console.log('OK Pressed'),
        },
      ],
      {cancelable: false},
    );
  };

  return (
    <ScrollView style={{flex: 1, backgroundColor: '#fff'}}>
      <Header name={'Setting'} />
      <View style={styles.container}>
        <View style={styles.profile}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyProfileScreen')}>
            <View style={styles.profileAvatarWrapper}>
              <Image
                source={{
                  uri: `${userProfile}`,
                }}
                style={styles.profileAvatar}
              />

              <TouchableOpacity
                onPress={() => navigation.navigate('EditProfileScreen')}>
                <View style={styles.profileAction}>
                  <FeatherIcon color="#fff" name="edit-3" size={15} />
                </View>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>

          <View>
            <Text style={styles.profileName}>{userName}</Text>
            <Text style={styles.profileAddress}>{showTitle}</Text>
            {/* <Text style={styles.profileAddress}>
            {showDepartMent}
            </Text> */}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('MyProfileScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: '#fe9400'}]}>
              <Feather
                color="#fff"
                name="user"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Portfolio</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ChangePassword')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: '#fe9400'}]}>
              <MaterialIcons
                color="#fff"
                name="password"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Change password</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('NotificationScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: COLORS.bag4Bg}]}>
              <FeatherIcon
                color="#fff"
                name="bell"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Notification</Text>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                borderRadius: 80,
                width: 20,
                height: 20,
                left: 134,
                top: 4,
                backgroundColor: COLORS.green,
              }}>
              <Text style={[styles.rowLabel, {fontWeight: 'bold'}]}>
                {totalNoti > 9 ? `${totalNoti}+` : totalNoti}
              </Text>
            </View>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <View style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: '#38C959'}]}>
              <FeatherIcon color="#fff" name="at-sign" size={20} />
            </View>

            <Text style={styles.rowLabel}>Email Notifications</Text>

            <View style={styles.rowSpacer} />

            <Switch
              trackColor={{false: '#767577', true: '#81b0ff'}}
              thumbColor={emailNotifications ? COLORS.logoColor : COLORS.red}
              ios_backgroundColor="#3e3e3e"
              onValueChange={emailNotifications =>
                EmailNotificationActiveOrNot(emailNotifications)
              }
              value={emailNotifications}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: '#38C959'}]}>
              <FeatherIcon color="#fff" name="bell" size={20} />
            </View>

            <Text style={styles.rowLabel}>Push Notifications</Text>

            <View style={styles.rowSpacer} />

            <Switch
              trackColor={{false: '#767577', true: '#81b0ff'}}
              thumbColor={pushNotifications ? COLORS.logoColor : COLORS.red}
              onValueChange={pushNotifications =>
                PushNotificationActiveOrNot(pushNotifications)
              }
              value={pushNotifications}
            />
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('FriendScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: '#fe9400'}]}>
              <FeatherIcon
                color={COLORS.white}
                name="users"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Friends</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support & about</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('HelpAndSupportScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: COLORS.bag3Bg}]}>
              <FeatherIcon
                color={COLORS.white}
                name="mail"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Help & support</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('PrivacyAndPoliciesScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: '#8e8d91'}]}>
              <MaterialIcons
                color={COLORS.white}
                name="lock-outline"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Privacy and policies</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('TermAdnConditionsScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: COLORS.bag3Bg}]}>
              <AntDesign
                color={COLORS.white}
                name="exclamationcircleo"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Terms & conditions</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('ReportProblemScreen')}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: COLORS.bag8Bg}]}>
              <FontAwesome
                color={COLORS.white}
                name="flag-o"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Report a problem</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setAccountDeleteModal(!accountDeleteModal)}
            style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: COLORS.lightRed}]}>
              <FontAwesome
                color={COLORS.white}
                name="trash-o"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Delete account</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => UserLogout()} style={styles.row}>
            <View style={[styles.rowIcon, {backgroundColor: COLORS.accent}]}>
              <MaterialIcons
                color={COLORS.white}
                name="exit-to-app"
                size={responsiveFontSize(2.4)}
              />
            </View>

            <Text style={styles.rowLabel}>Logout</Text>

            <View style={styles.rowSpacer} />

            <FeatherIcon color="#C6C6C6" name="chevron-right" size={20} />
          </TouchableOpacity>
        </View>
        <Modal isVisible={accountDeleteModal}>
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <View
              style={{
                backgroundColor: COLORS.white,
                width: responsiveWidth(85),
                borderRadius: 10,
                height: responsiveWidth(85),
              }}>
              <Pressable
                onPress={() => setAccountDeleteModal(!accountDeleteModal)}
                style={{
                  marginTop: 10,
                  zIndex: 1,
                  alignItems: 'flex-end',
                  width: '100%',
                  padding: 10,
                }}>
                <FontAwesome
                  color={COLORS.black}
                  size={responsiveFontSize(3)}
                  name="close"
                />
              </Pressable>
              <View
                style={{
                  height: responsiveWidth(50),
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <TextField
                  label="Enter your email-id"
                  icon={
                    <AntDesign name={'mail'} size={25} color={COLORS.black} />
                  }
                  value={email}
                  onChangeText={email => setEmail(email)}
                />
                <View style={{width: '90%'}}>
                  <Button
                    label="Submit"
                    onPress={() => AccountDeleteConfirm()}
                  />
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </View>
      <Loader visible={isloading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
  },
  /** Profile */
  profile: {
    padding: 24,
    backgroundColor: '#fff',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarWrapper: {
    position: 'relative',
  },
  profileAvatar: {
    width: 72,
    height: 72,
    borderRadius: 9999,
  },
  profileAction: {
    position: 'absolute',
    right: -2,
    bottom: -5,
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: 9999,
    backgroundColor: '#007bff',
  },
  profileName: {
    marginTop: 20,
    fontSize: 19,
    fontWeight: '600',
    color: '#414d63',
    textAlign: 'center',
  },
  profileAddress: {
    fontSize: 16,
    color: '#989898',
    textAlign: 'center',
  },
  /** Section */
  section: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    paddingVertical: 12,
    fontSize: 12,
    fontWeight: '600',
    color: '#9e9e9e',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  /** Row */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: 50,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    marginRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    fontSize: 17,
    fontWeight: '400',
    color: '#0c0c0c',
  },
  rowSpacer: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
  },
});
