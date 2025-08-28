import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView} from 'react-native';
import {ProfileBody, ProfileButtons} from './ProfileBody';
import Entypo from 'react-native-vector-icons/Entypo';
import BottomTabView from './BottomTabView';
import COLORS from '../../component/Colors';
import {useAppSelector} from '../../redux/hooks';
import {getData} from '../../lib/axios';
import Loader from '../../component/Loader';
import {useRoute} from '@react-navigation/native';

const MyProfileScreen = () => {
  const route = useRoute();
  const userId = route?.params?.item?.user_id;

  const [isloading, setIsLoading] = useState<boolean>(false);

  const [link, setLink] = useState(0);
  const [post, setPost] = useState(0);
  const [user, setUser] = useState('');

  const countData = async () => {
    setIsLoading(true);
    const data_result = await getData(
      `post-follow-following-count?user_id=${userId}`,
    );

    setPost(data_result?.data?.all_post_count);
    setLink(data_result?.data?.link);
    setUser(data_result?.data?.userDetail?.userdetail);
    setIsLoading(false);
  };

  useEffect(() => {
    countData();
  }, []);

  let circuls = [];
  let numberofcircels = 10;

  for (let index = 0; index < numberofcircels; index++) {
    circuls.push(
      <View key={index}>
        {index === 0 ? (
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              borderWidth: 1,
              opacity: 0.7,
              marginHorizontal: 5,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Entypo name="plus" style={{fontSize: 40, color: 'black'}} />
          </View>
        ) : (
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              backgroundColor: 'black',
              opacity: 0.1,
              marginHorizontal: 5,
            }}></View>
        )}
      </View>,
    );
  }

  return (
    <View style={{width: '100%', height: '100%', backgroundColor: 'white'}}>
      <View style={{width: '100%', padding: 10}}>
        <ProfileBody followers={link} post={post} user={user} />
      </View>
      <View style={{marginTop: 20}} />
      <BottomTabView userId={userId} user={user}/>
    </View>
  );
};

export default MyProfileScreen;
