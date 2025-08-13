import {
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import COLORS from '../../component/Colors';
import LinearGradient from 'react-native-linear-gradient';
import {useAppSelector} from '../../redux/hooks';
import {getData, postData, WESITE_URL} from '../../lib/axios';
import {greytext, title} from '../../component/homepage/Fonts';
import Modal from 'react-native-modal';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CustomTextField} from '../../component/TextBox/AuthTextBox';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FeatherIcon from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Button from '../../component/Button';
import {RequiredField} from '../../lib/validation';
import {showError, showSuccess} from '../../component/showMessage';
import Loader from '../../component/Loader';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../component/RootStackParamList';
import Icon from 'react-native-vector-icons/Ionicons';
import SearchBox from '../search/SearchBox';
import ImagePicker from 'react-native-image-crop-picker';
import firestore from '@react-native-firebase/firestore';
import {useIsFocused} from '@react-navigation/native';

interface CreateGroupProps {
  navigation: StackNavigationProp<RootStackParamList, 'CreateGroup'>;
}
let loaderMore = true;
const CreateGroup = ({navigation}: CreateGroupProps) => {
  const isFocus = useIsFocused();
  const {userData}: any = useAppSelector(state => state.user);
  const [userDetail] = useState(userData);
  const [loading, setLoading] = useState<boolean>(false);
  const [openGroupModal, setOpenGroupModal] = useState(false);
  const [imageUpload, setImageUpload] = useState<boolean>(false);
  const [openSearchBox, setOpenSearchBox] = useState<boolean>(false);
  const [groupProfile, setGroupProfile] = useState<string>(
    `${WESITE_URL}app_file/profileImg/profile.png`,
  );
  const [userCount, setUserCount] = useState<number>(0);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (search.trim() != '') {
        console.log(search.trim());
      }
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const [groupName, setGroupName] = useState<string>('');
  //pagination
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState<boolean>(false);

  const fetchFriend = async () => {
    setLoading(true);
    let query = `?page=${skip}`;

    try {
      const comment_result = await getData(`all-friend${query}`);
      if (comment_result.data.length == 0) {
        setShowLoader(false);
        setLoading(false);
        loaderMore = false;
      }
      if (comment_result.data.length != 0) {
        setData([...data, ...comment_result.data]);
        setSkip(skip + 1);
        setShowLoader(false);
        setLoading(false);
      }
      setUserCount(comment_result.countUser);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFriend();
  }, [isFocus]);

  const onEndReached = () => {
    if (loaderMore) {
      fetchFriend();
      setShowLoader(true);
    }
  };
  const ListFooterComponent = useCallback(() => {
    return showLoader && <ActivityIndicator size="large" />;
  }, []);
  //pagination

  useEffect(() => {
    fetchFriend();
  }, [isFocus]);

  const [liked, setLiked] = useState<any>([]);

  const Group = async () => {
    if (!liked.includes(userDetail?.user?.user_detail?.firebase_user_id)) {
      setLiked([...liked, userDetail?.user?.user_detail?.firebase_user_id]);
    }
    setOpenGroupModal(true);
  };
  const GroupCreate = async () => {
    const groupNameValid = RequiredField('Group name', groupName.trim());
    if (groupNameValid.error) {
      showError(groupNameValid.message);
      return false;
    }
    try {
      setLoading(true);
      const data = {
        conversion_id: `kreative_${Math.floor(
          Math.random() * 1000000000 + 1,
        )}_${new Date().getTime()}`,
        group_name: `${groupName}`,
        group_image: `https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=2.5&w=256&h=256&q=80`,
        user_id: liked,
        type: 'group',
      };
      const create_result = await postData('group-create', data);
      if (create_result?.status) {
        showSuccess(create_result.message);
        setOpenGroupModal(false);
        setGroupName('');
        setLiked([]);
        setLoading(false);
        return false;
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const ImagePick = () => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      mediaType: 'photo',
      cropping: true,
    })
      .then(image => {
        setImageUpload(false);
        setGroupProfile(image.path);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const imageOpenCamera = () => {
    ImagePicker.openCamera({
      width: 500,
      height: 500,
      mediaType: 'photo',
      cropping: true,
    })
      .then(image => {
        setImageUpload(false);
        setGroupProfile(image.path);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const GroupHeader = () => {
    return (
      <LinearGradient colors={COLORS.homeGradient} style={styles.headerMain}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{flexDirection: 'row', marginTop: 60}}>
            <AntDesign name={'arrowleft'} size={30} color={COLORS.black} />
            <View style={{flexDirection: 'column'}}>
              <Text style={[title, {marginLeft: 14}]}>New group</Text>
              <Text
                style={{
                  color: COLORS.black,
                  fontSize: responsiveFontSize(1.9),
                  fontWeight: '500',
                  marginLeft: 14,
                }}>
                {`${liked.length}`} of {`${userCount}`} selected
              </Text>
            </View>
          </TouchableOpacity>
          <View style={{flexDirection: 'row'}}>
            {liked.length > 0 && (
              <TouchableOpacity
                onPress={() => Group()}
                style={{paddingHorizontal: 14, marginTop: 60}}>
                <Text
                  style={{
                    color: COLORS.black,
                    fontSize: responsiveFontSize(2.4),
                    fontWeight: '600',
                  }}>
                  Create
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={() => setOpenSearchBox(!openSearchBox)}
              style={{
                flexDirection: 'row',
                marginTop: 60,
                alignItems: 'center',
              }}>
              {openSearchBox ? (
                <Icon
                  name="close"
                  size={responsiveFontSize(3.5)}
                  color={COLORS.black}
                />
              ) : (
                <Icon
                  name="search"
                  size={responsiveFontSize(3.5)}
                  color={COLORS.black}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    );
  };

  const separator = useCallback((e: any) => {
    if (e.leadingItem.type == 'chat') {
      return (
        <View style={{marginHorizontal: 31, paddingVertical: 7}}>
          <View
            style={{
              borderBottomWidth: 1,
              borderBottomColor: COLORS.bag10Bg,
              width: '100%',
            }}
          />
        </View>
      );
    }
  }, []);

  return (
    <View style={{flex: 1, backgroundColor: COLORS.white}}>
      <GroupHeader />
      {openSearchBox && (
        <View style={{padding: 10}}>
          <SearchBox search={search} setSearch={setSearch} />
        </View>
      )}

      <FlatList
        data={data}
        contentContainerStyle={{paddingBottom: 250, marginTop: 10}}
        scrollEnabled={false}
        ItemSeparatorComponent={e => separator(e)}
        listFooterComponent={ListFooterComponent}
        onEndReached={onEndReached}
        renderItem={({item}) => (
          <>
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                if (liked.includes(item.id)) {
                  let unlike = liked.filter((elem: any) => elem !== item.id);
                  setLiked(unlike);
                } else {
                  setLiked([...liked, item.id]);
                }
              }}
              style={[styles.chatItem]}>
              <Image
                source={{uri: item.profile}}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 50,
                  margin: 5,
                  borderColor: liked.includes(item.id)
                    ? COLORS.green
                    : COLORS.bag10Bg,
                  borderWidth: 2,
                }}
              />
              <View
                style={{
                  alignItems: 'center',
                  marginLeft: 10,
                  width: '75%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <View style={{flexDirection: 'column'}}>
                  <Text
                    style={[
                      greytext,
                      {color: COLORS.black, fontWeight: 'bold'},
                    ]}>
                    {item.name}
                  </Text>
                  <Text style={[{color: COLORS.black, fontWeight: 'bold'}]}>
                    {item.userName}
                  </Text>
                </View>
                <View>
                  {liked.includes(item.id) ? (
                    <MaterialCommunityIcons
                      size={responsiveFontSize(3.5)}
                      color={COLORS.black}
                      name="checkbox-outline"
                    />
                  ) : (
                    <MaterialCommunityIcons
                      size={responsiveFontSize(3.5)}
                      color={COLORS.black}
                      name="checkbox-blank-outline"
                    />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          </>
        )}
      />
      <Modal isVisible={openGroupModal}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <View
            style={{
              backgroundColor: COLORS.white,
              width: responsiveWidth(80),
              height: responsiveHeight(40),
              borderRadius: 10,
            }}>
            <Pressable
              onPress={() => setOpenGroupModal(false)}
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
                paddingTop: 20,
                alignItems: 'center',
                backgroundColor: COLORS.white,
                width: responsiveWidth(80),
                height: responsiveHeight(45),
                borderRadius: 10,
              }}>
              <View style={styles.profile}>
                {imageUpload && (
                  <View
                    style={{
                      flexDirection: 'row',
                      paddingBottom: 8,
                    }}>
                    <TouchableOpacity onPress={() => imageOpenCamera()}>
                      <AntDesign
                        name="camera"
                        size={responsiveScreenFontSize(4)}
                        color={COLORS.black}
                      />
                    </TouchableOpacity>
                    <View style={{padding: 7}} />
                    <TouchableOpacity onPress={() => ImagePick()}>
                      <Entypo
                        name="images"
                        size={responsiveScreenFontSize(4)}
                        color={COLORS.black}
                      />
                    </TouchableOpacity>
                  </View>
                )}

                <TouchableOpacity
                  onPress={() => setImageUpload(!imageUpload)}
                  style={styles.profileAvatarWrapper}>
                  <Image
                    source={{
                      uri: `${groupProfile}`,
                    }}
                    style={styles.profileAvatar}
                  />

                  <View>
                    <View style={styles.profileAction}>
                      <FeatherIcon color="#fff" name="edit-3" size={15} />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              <CustomTextField
                label="Enter group name"
                icon={
                  <FontAwesome name={'user'} size={25} color={COLORS.black} />
                }
                value={groupName}
                onChangeText={groupName => setGroupName(groupName)}
              />
              <View style={{marginTop: 15, width: '70%'}}>
                <Button label="Create" onPress={() => GroupCreate()} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
      <Loader visible={loading} />
    </View>
  );
};

export default CreateGroup;

const styles = StyleSheet.create({
  chatItem: {
    flexDirection: 'row',
    marginHorizontal: 14,
    alignItems: 'center',
  },
  profile: {
    backgroundColor: '#fff',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarWrapper: {
    paddingBottom: 20,
  },
  profileAvatar: {
    width: 72,
    height: 72,
    borderRadius: 9999,
  },
  profileAction: {
    position: 'absolute',
    right: -4,
    bottom: -10,
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: 9999,
    backgroundColor: '#007bff',
  },
  headerMain: {
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
    //paddingHorizontal: 10,
    //paddingTop: 22,
    paddingBottom: 10,
  },
});
