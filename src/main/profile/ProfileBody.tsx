import React, {FC, useState} from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import COLORS from '../../component/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useAppSelector} from '../../redux/hooks';

interface ProfileBodyProps {
  post: string | number;
  followers: string | number;
}

export const ProfileBody: FC<ProfileBodyProps> = ({post, followers}) => {
  const navigation = useNavigation();

  const {userData}: any = useAppSelector(state => state?.user);
  let item = userData?.user?.user_detail;

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: responsiveHeight(5),
        }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            justifyContent: 'center',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <AntDesign
            name="arrowleft"
            size={responsiveFontSize(4)}
            color={COLORS.black}
          />
          <Text
            style={{
              fontSize: responsiveFontSize(2.4),
              marginLeft: 7,
              color: COLORS.dark,
              fontWeight: 'bold',
            }}>
            {item?.userName}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('NotificationScreen')}
          style={{alignItems: 'center'}}>
          <Feather
            name="bell"
            style={{
              fontSize: 25,
              color: 'black',
              paddingHorizontal: 15,
            }}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <Image
          source={{
            uri: item?.profile_img
              ? item.profile_img
              : 'https://i.pravatar.cc/150',
          }}
          style={styles.avatar}
        />
        <TouchableOpacity
          onPress={() => navigation.navigate('EditProfileScreen')}>
          <View
            style={{
              width: 30,
              height: 30,
              backgroundColor: COLORS.green,
              borderRadius: 20,
              position: 'absolute',
              right: 20,
              bottom: -45,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Feather
              color="#fff"
              name="edit-3"
              size={responsiveFontSize(2.7)}
            />
          </View>
        </TouchableOpacity>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{post}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          {/* <View style={styles.stat}>
            <Text style={styles.statNumber}>300</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View> */}
        </View>
      </View>

      <View style={styles.userInfo}>
        {item.union_nonunion ? (
          <Text style={styles.username}>
            {userData?.user?.name} ({item?.union_nonunion})
          </Text>
        ) : (
          <Text style={styles.username}>{userData?.user?.name}</Text>
        )}
        <Text style={styles.bio}>
          {item.showTitle} | {item.showDepartment}
        </Text>
        {/* <Text style={styles.bio}>Loves travel 🌍 | Coffee addict ☕</Text> */}
      </View>
    </View>
  );
};

export const ProfileButtons = () => {
  const navigation = useNavigation();
  return (
    <>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          paddingVertical: 5,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('EditProfileScreen')}
          style={{
            width: '100%',
          }}>
          <View
            style={{
              width: '100%',
              height: 35,
              borderRadius: 5,
              borderColor: '#DEDEDE',
              borderWidth: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              style={{
                fontWeight: 'bold',
                fontSize: 14,
                letterSpacing: 1,
                opacity: 0.8,
                color: COLORS.dark,
              }}>
              Edit Profile
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    padding: responsiveWidth(4),
    alignItems: 'center',
    marginTop: responsiveHeight(2),
  },
  avatar: {
    width: responsiveWidth(24),
    height: responsiveWidth(24),
    borderRadius: responsiveWidth(12),
    marginRight: responsiveWidth(5),
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flex: 1,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: COLORS.darkGray,
  },
  statLabel: {
    fontSize: responsiveFontSize(1.5),
    color: '#555',
  },
  userInfo: {
    paddingHorizontal: responsiveWidth(4),
  },
  username: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: COLORS.dark,
  },
  bio: {
    marginTop: responsiveHeight(0.5),
    color: COLORS.dark,
    fontSize: responsiveFontSize(1.8),
  },
  tabs: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
    marginTop: responsiveHeight(1),
  },
  tab: {
    flex: 1,
    paddingVertical: responsiveHeight(1.5),
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#000',
  },
  tabText: {
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
    color: COLORS.dark,
  },
  grid: {
    paddingBottom: responsiveHeight(2),
  },
  gridImage: {
    width: responsiveWidth(33.3),
    height: responsiveWidth(33.3),
  },
});
