import {
  StyleSheet,
  KeyboardAvoidingView,
  View,
  Alert,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {FC, useState} from 'react';
import {showSuccess} from './showMessage';
import {DocumentUplod, postData} from '../lib/axios';
import {useAppSelector} from '../redux/hooks';
import {TextArea} from './TextBox/AuthTextBox';
import Button from './Button';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import COLORS from './Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import Loader from './Loader';

const PostUpload = ({route}: any) => {
  const navigation = useNavigation();
  const {typeUpload, postResult, videoThumbnail, postType} = route.params;

  const [caption, setCaption] = useState('');
  const {userData}: any = useAppSelector(state => state.user);

  const [loading, setLoading] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>(userData.user.id);
  const PostShare = async () => {
    setLoading(true);
    let imgpath: any = '';
    let thumbnail: any = '';

    if (postType == 'video') {
      imgpath = await DocumentUplod(postResult, 'video');
      thumbnail = await DocumentUplod(videoThumbnail, 'image');
    } else {
      imgpath = await DocumentUplod(postResult, 'image');
      thumbnail = imgpath;
    }
    const result = await postData('post-insert', {
      user_id: userId,
      post_type: typeUpload,
      type: postType,
      thumbnail: thumbnail.data,
      url: imgpath.data,
      sort_desc: caption,
    });
    console.log(result);
    setLoading(false);
    showSuccess(`Post has been uploaded successfully.`);
  };

  const postDiscard = () => {
    Alert.alert(
      'Discard post',
      'Do you want to discard this post?', // <- this part is optional, you can pass an empty string
      [
        {
          text: 'Yes',
          onPress: () => navigation.navigate('DrawerNavigationScreen'),
        },
        {
          text: 'No',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
      ],
      {cancelable: false},
    );
  };

  return (
    <ScrollView style={{flex: 1}}>
      <View style={{width: 41}}>
        <TouchableOpacity
          style={{
            left: responsiveWidth(5),
            top: responsiveHeight(5),
            borderRadius: responsiveFontSize(10),
            padding: responsiveFontSize(1.1),
            backgroundColor: COLORS.transprant,
          }}
          onPress={() => postDiscard()}>
          <AntDesign
            name={'closecircle'}
            size={responsiveFontSize(3)}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>
      <View style={{marginTop: 50, width: '100%', alignItems: 'center'}}>
        <View style={{width: '90%', height: responsiveHeight(55)}}>
          {postType == 'image' ? (
            <Image
              style={[StyleSheet.absoluteFill, {borderRadius: 10}]}
              resizeMode="cover"
              source={{uri: postResult}}
            />
          ) : (
            <Image
              style={[StyleSheet.absoluteFill, {borderRadius: 10}]}
              resizeMode="cover"
              source={{uri: videoThumbnail}}
            />
          )}
        </View>
      </View>
      <KeyboardAvoidingView behavior="position">
        <TextArea
          label="Write a summary for this post."
          value={caption}
          onChangeText={caption => setCaption(caption)}
        />
      </KeyboardAvoidingView>

      <View style={{alignItems: 'center', marginTop: 7, width: '100%'}}>
        <View style={{width: '90%'}}>
          <Button label="Submit" onPress={() => PostShare()} />
        </View>
      </View>
      <Loader visible={loading} />
    </ScrollView>
  );
};

export default PostUpload;

const styles = StyleSheet.create({});
