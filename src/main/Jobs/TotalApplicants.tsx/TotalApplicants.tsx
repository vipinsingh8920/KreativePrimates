import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import LinearGradient from 'react-native-linear-gradient';
import COLORS from '../../../component/Colors';
import Header from '../../../component/Header';
import {getData, postData} from '../../../lib/axios';
import Loader from '../../../component/Loader';
import NoData from '../../../component/NoData';
import ApplicantsSkeleton from './ApplicantsSkeleton';

const TotalApplicants = ({route, navigation}) => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);

  const GetAllApplicants = async () => {
    setLoading(true);
    try {
      let result = await getData(`apply-list/${route?.params?.id}`);
      setApplicants(result?.data);
    } catch (err) {
      console.log('getting error ', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetAllApplicants();
  }, []);

  const CreateChat = async item => {
    const newObj = {
      id: item?.user_id,
      conversion_id: item?.conversion_id,
      name: item?.appliyer?.name,
      userName: item?.appliyer?.name,
      profile: item?.appliyerdetails?.profile_img,
      last_msg: '',
      type: 'chat',
      add_more_admin: null,
      message_only_admin: '0',
      user_id: '',
      unreadmsgs: '10',
      lastmsg: 'Hey Bro Whats up',
      last_message_date: '',
      lastonline: item?.appliyer?.lastonline,
    };
    if (item?.conversion_id) {
      navigation.navigate('ChatScreen', {data: newObj});
    } else {
      const result = await postData('send-request', {
        friendid: item?.user_id,
        status: 'accept',
      });
      const newObj2 = {
        id: item?.user_id,
        conversion_id: result?.conversion_id,
        name: item?.appliyer?.name,
        userName: item?.appliyer?.name,
        profile: item?.appliyerdetails?.profile_img,
        last_msg: '',
        type: 'chat',
        add_more_admin: null,
        message_only_admin: '0',
        user_id: '',
        unreadmsgs: '10',
        lastmsg: 'Hey Bro Whats up',
        last_message_date: '',
        lastonline: item?.appliyer?.lastonline,
      };
      console.log('new object...', newObj2);
      navigation.navigate('ChatScreen', {data: newObj2});
      console.log('response from send request api...', result);
    }
  };

  const renderItem = ({item}) => {
    return (
      <View style={styles.card}>
        <Image
          source={{uri: item?.appliyerdetails?.profile_img}}
          style={styles.avatar}
        />

        <View style={{flex: 1, marginLeft: responsiveWidth(3)}}>
          <Text style={styles.name}>{item?.appliyerdetails?.userName}</Text>
          <Text style={styles.email}>{item?.appliyerdetails?.showTitle}</Text>
          <Text style={styles.jobTitle}>
            Applied For: {item?.jobs?.job_title}
          </Text>
        </View>

        <TouchableOpacity activeOpacity={0.8} onPress={() => CreateChat(item)}>
          <LinearGradient
            colors={COLORS.homeGradient}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.messageButton}>
            <Text style={styles.messageText}>Message</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header name="Total Applicants" search />

      {loading ? (
       <ApplicantsSkeleton/>
      ) : applicants?.data?.length === 0 ? (
        <NoData />
      ) : (
        <FlatList
          data={applicants?.data}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={{padding: responsiveWidth(4)}}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default TotalApplicants;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  header: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: responsiveHeight(2),
    color: COLORS.primary || '#3b82f6',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: responsiveWidth(3.5),
    marginBottom: responsiveHeight(1.5),
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
    alignItems: 'center',
  },
  avatar: {
    width: responsiveWidth(14),
    height: responsiveWidth(14),
    borderRadius: responsiveWidth(7),
    backgroundColor: '#eee',
  },
  name: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#222',
  },
  email: {
    fontSize: responsiveFontSize(1.7),
    color: '#666',
    marginVertical: 2,
  },
  jobTitle: {
    fontSize: responsiveFontSize(1.6),
    color: COLORS.green,
    fontWeight: '600',
  },
  messageButton: {
    borderRadius: 20,
    height: responsiveHeight(3),
    width: responsiveWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageText: {
    color: '#fff',
    fontSize: responsiveFontSize(1.6),
    fontWeight: '600',
  },
});
