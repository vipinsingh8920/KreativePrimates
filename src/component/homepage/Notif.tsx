import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React,{useState} from 'react';
import COLORS from '../Colors';
import {FriendsProfileData} from './data/Database';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {NotificationComponent} from '../NotificationComponent';
import { responsiveHeight } from 'react-native-responsive-dimensions';
const Notifications = () => {
  const data=[
    {
      name: 'Ram_Charan',
      accountName: 'Ram Charan',
      profileImage: require('../../component/homepage/data/storage/images/profile5.jpg'),
      posts: 56,
      followers: 6542,
      following: 43,
      follow: false,
    },
    {
      name: 'The_Tom',
      accountName: 'Tom',
      profileImage: require('../../component/homepage/data/storage/images/profile5.jpg'),
      posts: 24,
      followers: 1253,
      following: 64,
      follow: false,
    },
    {
      name: 'live_long',
      accountName: 'Live Long',
      profileImage: require('../../component/homepage/data/storage/images/profile2.jpg'),
      posts: 21,
      followers: 7886,
      following: 32,
      follow: false,
    },
    {
      name: 'the_real_hero',
      accountName: 'Ram Charan',
      profileImage: require('../../component/homepage/data/storage/images/post1.jpg'),
      posts: 123,
      followers: 64253,
      following: 32,
      follow: false,
    },
    {
      name: 'the_jerry',
      accountName: 'The Jerry',
      profileImage: require('../../component/homepage/data/storage/images/post2.jpg'),
      posts: 56,
      followers: 6542,
      following: 43,
      follow: false,
    },
    {
      name: 'angry_bird',
      accountName: 'Angry Bird',
      profileImage: require('../../component/homepage/data/storage/images/post3.jpg'),
      posts: 452,
      followers: '564k',
      following: 31,
      follow: false,
    },
    {
      name: 'mr_bean',
      accountName: 'Mr Bean',
      profileImage: require('../../component/homepage/data/storage/images/post4.jpg'),
      posts: 543,
      followers: '435k',
      following: 22,
      follow: false,
    },
    {
      name: 'the_Jd',
      accountName: 'Mr JD',
      profileImage: require('../../component/homepage/data/storage/images/post5.jpg'),
      posts: 234,
      followers: '763k',
      following: 332,
      follow: false,
    },
    {
      name: '_don_',
      accountName: 'Don',
      profileImage: require('../../component/homepage/data/storage/images/post6.jpg'),
      posts: 111,
      followers: 11223,
      following: 1,
      follow: false,
    },
    {
      name: 'black_white',
      accountName: 'blackWhite',
      profileImage: require('../../component/homepage/data/storage/images/post7.jpg'),
      posts: 121,
      followers: 43213,
      following: 21,
      follow: false,
    },
    {
      name: 'iron_man',
      accountName: 'Iron Man',
      profileImage: require('../../component/homepage/data/storage/images/post8.jpg'),
      posts: 432,
      followers: '987k',
      following: 24,
      follow: false,
    },
    {
      name: 'funny_videos',
      accountName: 'Funny Video Official',
      profileImage: require('../../component/homepage/data/storage/images/post9.jpg'),
      posts: '1.2k',
      followers: '1.2M',
      following: 12,
      follow: false,
    },
    {
      name: 'mr_jhon',
      accountName: 'Mr Jhony',
      profileImage: require('../../component/homepage/data/storage/images/post10.jpg'),
      posts: 533,
      followers: 64322,
      following: 123,
      follow: false,
    },
  ]
  return (
    <View style={styles.container}>
     <View style={styles.headerSec} />
     <View style={{paddingHorizontal: 14,flexGrow:1}}>

 
     <Text style={{fontWeight: 'bold',color:COLORS.black, paddingVertical: 10}}>
          Suggestions for you
        </Text>

        <FlatList
                data={data}
                renderItem={({item, index})=><NotificationComponent item={item} index={index} />}
                keyExtractor={(item, index) => String(index)}
                ListFooterComponent={<View style={{height:responsiveHeight(57)}}/>}
             />

      </View>
    </View>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
  },
  headerSec: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    backgroundColor: COLORS.logoColor2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },

});
