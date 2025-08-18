import React, {FC, useCallback, useRef, useState} from 'react';
import {View, Text, Dimensions, TouchableOpacity, Image} from 'react-native';
import Video, {
  VideoRef,
  OnBufferData,
  OnVideoErrorData,
} from 'react-native-video';
import Ionic from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useIsFocused} from '@react-navigation/native';
import COLORS from '../../component/Colors';
import {useNavigation} from '@react-navigation/native';
import Loader from '../../component/Loader';
import {postData} from '../../lib/axios';
import {useAppSelector} from '../../redux/hooks';
import Share from 'react-native-share';

type SingleReelProps = {
  item: any;
  commentLikeOrNot: boolean;
  index: number;
  currentIndex: any;
  setMute: (e: any) => void;
  mute: boolean;
};

const SingleReel: FC<SingleReelProps> = ({
  item,
  commentLikeOrNot,
  index,
  currentIndex,
  setMute,
  mute,
}) => {
  const navigation = useNavigation();
  const {loading, userData} = useAppSelector(state => state.user);
  const [fullname, setFullName] = useState(userData.user.name);
  const isFocused = useIsFocused();
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;
  const [isloading, setIsLoading] = useState(false);
  const videoRef = useRef<VideoRef>(null);

  const onBuffer = (param: OnBufferData) => {
    console.log('onVideoBuffer', param.isBuffering);
  };
  const onError = (err: OnVideoErrorData) => {
    console.log('onVideoBuffer', err);
  };

 

  const [commentLike, setCommentLike] = useState(commentLikeOrNot);
  const [likeCount, setLikeCount] = useState(item.like_count);

  const [userDetail] = useState(userData);

  const PostLike = async () => {
    setIsLoading(true);
    try {
      let bodyData = {
        post_user_id: item.user_id,
        post_id: item.postId,
        notification: `${fullname} like you post`,
        thumbnail: item.thumbnail,
      };
      const postLikeCount = await postData('post-like', bodyData);
      setLikeCount(postLikeCount.data.post_like_count);
      setCommentLike(!commentLike);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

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

  const GetLikeStatus = useCallback(() => {
    if (commentLike) {
      return (
        <>
          <AntDesign name="heart" style={{color: COLORS.red, fontSize: 25}} />
          <Text style={{color: COLORS.black}}>{likeCount}</Text>
        </>
      );
    } else {
      return (
        <>
          <AntDesign
            name="hearto"
            style={{color: COLORS.white, fontSize: 25}}
          />
          <Text style={{color: COLORS.black}}>{likeCount}</Text>
        </>
      );
    }
  }, [commentLike, likeCount]);

  return (
    <View
      style={{
        width: windowWidth,
        height: windowHeight,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setMute(!mute)}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
        }}>
        <Video
          ref={videoRef}
          onBuffer={onBuffer}
          onError={onError}
          repeat={true}
          resizeMode="cover"
          paused={
            !isFocused == false
              ? currentIndex == index
                ? false
                : true
              : !isFocused
          }
          source={item.url}
          muted={mute}
          bufferConfig={{
            minBufferMs: 15000,
            maxBufferMs: 30000,
            bufferForPlaybackMs: 2500,
            bufferForPlaybackAfterRebufferMs: 5000,
          }}
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
          }}
        />
      </TouchableOpacity>
      {mute && (
        <Ionic
          name="volume-mute"
          style={{
            fontSize: 20,
            color: 'white',
            position: 'absolute',
            borderRadius: 100,
            padding: 20,
          }}
        />
      )}
      <View
        style={{
          position: 'absolute',
          width: windowWidth,
          zIndex: 1,
          bottom: 0, //edited
        }}>
        <View style={{marginBottom: 17}}>
          <TouchableOpacity
            // onPress={
            //   navigation.navigate('FriendProfile', {
            //     id: item.user_id,
            //     name: item.name,
            //     photo: item.photo,
            //     mobile: item.mobile,
            //   })
            // }
            onPress={() =>
              navigation.navigate('MyProfileScreen', {
                item: item
              })
            }
            style={{width: 150}}>
            <View
              style={{width: 100, flexDirection: 'row', alignItems: 'center'}}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 100,
                  backgroundColor: 'white',
                  margin: 10,
                }}>
                <Image
                  source={{uri: item.user_photo}}
                  style={{
                    width: '100%',
                    height: '100%',
                    resizeMode: 'cover',
                    borderRadius: 100,
                  }}
                />
              </View>
              <View style={{flexDirection: 'column'}}>
                <Text style={{color: 'white', fontSize: 16}}>
                  {item.user_name}
                </Text>
                <Text style={{color: 'white', fontSize: 14}}>
                  {item.time_ago}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={{
          position: 'absolute',
          bottom: 10, //edited
          right: 0,
          marginBottom: 10,
        }}>
        <TouchableOpacity
          onPress={() => PostLike()}
          style={{padding: 10, alignItems: 'center'}}>
          <GetLikeStatus />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('CommentScreen', {item: item.id,data:item})}
          style={{padding: 10}}>
          <Ionic
            name="chatbubble-outline"
            style={{color: 'white', fontSize: 25}}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            SharePost(`${item.url}`, `${item.posttext}`, item.postId)
          }
          style={{padding: 10}}>
          <Ionic
            name="paper-plane-outline"
            style={{color: 'white', fontSize: 25}}
          />
        </TouchableOpacity>
        <View
          style={{
            width: 30,
            height: 30,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: 'white',
            margin: 10,
          }}>
          <Image
            source={{uri: item.user_photo}}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 10,
              resizeMode: 'cover',
            }}
          />
        </View>
      </View>
      <Loader visible={isloading} />
    </View>
  );
};

export default SingleReel;
