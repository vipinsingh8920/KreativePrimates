import {
  Image,
  StyleSheet,
  Alert,
  Text,
  TouchableOpacity,
  View,
  Dimensions
} from 'react-native';
import React, {FC, memo, useCallback, useRef, useState} from 'react';
import {greytext, heading} from '../../component/homepage/Fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from '../../component/Colors';
import Video, {
  VideoRef,
  OnBufferData,
  OnVideoErrorData,
} from 'react-native-video';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {InCenterConsumer} from '@n1ru4l/react-in-center-of-screen';
import {useAppSelector} from '../../redux/hooks';
import { postData } from '../../lib/axios';
import Share from 'react-native-share';

interface feedItemProps {
  data: any;
  mute: boolean;
  setMute?: (e: any) => void;
}
const { height } = Dimensions.get('window');

const FeedItemViewer: FC<feedItemProps> = ({data, mute, setMute}) => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const VideoPlayer = useRef<VideoRef>(null);
  const [likeCount, setLikeCount] = useState(data.likes);
  const {userData}: any = useAppSelector(state => state.user);
  const [userDetail] = useState(userData);


  const SharePost = (data: string, message: string, post_id: number) => {
    
    
    const options = {
      message: `${message}`,
      url: `${data}`,
      subject: `${userDetail.user.name} has shared a post with you.`,
    };
    Share.open(options)
      .then(async res => {
        await postData('share-post', {
          user_id: userDetail.user.id,
          post_id: post_id,
          share_link: data,
        });
      })
      .catch(err => {
        err && console.log(err);
      });
  };

  const RemovePost = (post_id: number) => {
    Alert.alert('Post remove', 'Would you like to delete this post?', [
      {
        text: 'No',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {text: 'Yes', onPress: () => console.log('OK Pressed')},
    ]);
  };

  const onBuffer = (param: OnBufferData) => {
    console.log('onVideoBuffer', param.isBuffering);
  };
  const onError = (err: OnVideoErrorData) => {
    console.log('onVideoBuffer', err);
  };
  type ThumbnailProps = {
    thumbnail: string;
  };
  const Thumbnail: FC<ThumbnailProps> = ({thumbnail}) => {
    return <Image source={{uri: thumbnail}} style={StyleSheet.absoluteFill} />;
  };

  const [postLikeCheck, setPostLikeCheck] = useState(
    data?.like_or_not === data.postId ? true : false,
  );

  const GetLikeStatus = useCallback(() => {
    if (postLikeCheck) {
      return <Icon name="heart" color={COLORS.red} size={25} />;
    } else {
      return <Icon name="heart-outline" color={COLORS.black} size={25} />;
    }
  }, [postLikeCheck]);

  const PostLike = async () => {
    // setIsLoading(true)
    try {
      let bodyData = {
        user_id: userDetail.user.id,
        post_user_id: data.user_id,
        post_id: data.postId,
        notification: `${userDetail.user.name} like you post`,
        thumbnail: data.thumbnail,
      };
      const postLikeCount = await postData('post-like', bodyData);
     
      setLikeCount(postLikeCount.data.post_like_count);
      setPostLikeCheck(!postLikeCheck);
      //  setIsLoading(false)
    } catch (error) {
      console.log(error);
      // setIsLoading(false)
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.feedItem}>
        <View style={styles.feedItemHeader}>
          <View style={{flexDirection: 'row'}}>
            <Image
              source={{
                uri: data.avatarurl
                  ? data.avatarurl
                  : 'https://static.vecteezy.com/system/resources/thumbnails/000/439/863/small/Basic_Ui__28186_29.jpg',
              }}
              style={styles.avatar}
            />
            <View style={{marginLeft: 10}}>
              <Text style={heading}>{data.name?data.name:'User'}</Text>
              <Text style={greytext}>{data.posttime?data.posttime:"Hello Developers"}</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row'}}>
            {/* <TouchableOpacity>
            <Icon name="ellipsis-horizontal-outline" size={25} color={'grey'} />
          </TouchableOpacity> */}

            <TouchableOpacity onPress={() => RemovePost(data.postId)}>
              <Icon name="close-outline" size={25} color={'grey'} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={{marginHorizontal: 10, marginBottom: 10}}>
          <InCenterConsumer>
            {({isInCenter}: any) => (
              <View
                style={{
                  width: responsiveWidth(91),
                  height: responsiveHeight(70),
                }}>
                {data.type == 'image' ? (
                  <Image
                    source={{uri: data.url}}
                    style={[StyleSheet.absoluteFill, styles.postImage]}
                  />
                ) : (
                  <>
                    <Thumbnail thumbnail={`${data.thumbnail}`} />
                    <Video
                      paused={
                        !isFocused == false
                          ? isInCenter
                            ? false
                            : true
                          : !isFocused
                      }
                      ref={VideoPlayer}
                      source={{uri: `${data.url}`}}
                      style={[StyleSheet.absoluteFill, styles.postImage]}
                      resizeMode="cover"
                      playInBackground={false}
                      muted={mute}
                      bufferConfig={{
                        minBufferMs: 15000,
                        maxBufferMs: 30000,
                        bufferForPlaybackMs: 2500,
                        bufferForPlaybackAfterRebufferMs: 5000,
                      }}
                      onBuffer={onBuffer}
                      onError={onError}
                      repeat={true}
                    />
                  </>
                )}
              </View>
            )}
          </InCenterConsumer>
          <Text style={[greytext, {marginTop: 10, color: COLORS.black}]}>
            {data.posttext}
          </Text>
          <View style={[styles.row, {marginTop: 10}]}>
            <TouchableOpacity onPress={() => PostLike()} style={styles.rowAtt}>
              <GetLikeStatus />
              <Text
                style={[
                  greytext,
                  {
                    marginTop: 2,
                    marginLeft: 7,
                    fontWeight: 'bold',
                    color: COLORS.black,
                  },
                ]}>
                {likeCount} Likes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CommentScreen', {item: data.postId})
              }
              style={styles.rowAtt}>
              <Icon name="chatbubble-outline" size={25} color={COLORS.black} />
              <Text
                style={[
                  greytext,
                  {
                    marginTop: 2,
                    marginLeft: 7,
                    fontWeight: 'bold',
                    color: COLORS.black,
                  },
                ]}>
                {data.comment} Comments
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rowAtt}
              onPress={() =>
                SharePost(`${data.url},${data.posttext},data.postId`)
              }>
              <Icon name="arrow-redo-outline" size={25} color={COLORS.black} />
              <Text
                style={[
                  greytext,
                  {
                    marginTop: 2,
                    marginLeft: 7,
                    fontWeight: 'bold',
                    color: COLORS.black,
                  },
                ]}>
                {data.share} Share
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default memo(FeedItemViewer);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  // feedItem: {
  //   marginTop: 14,
  //   width: '95%',
  //   marginBottom: 20,
  //   borderRadius: 10,
  //   backgroundColor: COLORS.white,
  //   elevation: 10,
   
  // },
  feedItem: {
    width: '95%',
    height: height,
    backgroundColor: COLORS.white,
    shadowColor:"#000",
    shadowOffset:{width:0,height:2},
    shadowOpacity:0.2,
    shadowRadius:4
  },

  feedItemHeader: {
    padding: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    //marginBottom:20,
    //backgroundColor:"red",
    height:responsiveHeight(12),
    alignItems:"center"
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 30,
  },

  postImage: {
    alignSelf: 'center',
    borderRadius: 7,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  rowAtt: {
    flexDirection: 'row',
  },
});
