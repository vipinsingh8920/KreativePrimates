// import {
//   Image,
//   StyleSheet,
//   Alert,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import React, {FC, memo, useCallback, useRef, useState} from 'react';
// import {greytext, heading, title} from './Fonts';
// import Icon from 'react-native-vector-icons/Ionicons';
// import COLORS from '../Colors';
// import Video, {
//   VideoRef,
//   OnBufferData,
//   OnVideoErrorData,
// } from 'react-native-video';
// import {
//   responsiveFontSize,
//   responsiveHeight,
//   responsiveWidth,
// } from 'react-native-responsive-dimensions';
// import {useIsFocused, useNavigation} from '@react-navigation/native';
// import {InCenterConsumer} from '@n1ru4l/react-in-center-of-screen';
// import {useAppSelector} from '../../redux/hooks';
// import {postData} from '../../lib/axios';
// import Share from 'react-native-share';

// interface feedItemProps {
//   data: any;
//   mute: boolean;
//   setMute?: (e: any) => void;
// }

// const FeedItem: FC<feedItemProps> = ({data, mute, setMute}) => {
//   const navigation = useNavigation();
//   const isFocused = useIsFocused();
//   const VideoPlayer = useRef<VideoRef>(null);
//   const [likeCount, setLikeCount] = useState(data.likes);
//   const {userData}: any = useAppSelector(state => state.user);
//   const [userDetail] = useState(userData);

//   const SharePost = (data: string, message: string, post_id: number) => {
//     const options = {
//       message: `${message}`,
//       url: `${data}`,
//       subject: `${userDetail.user.name} has shared a post with you.`,
//     };
//     Share.open(options)
//       .then(async res => {
//         await postData('share-post', {
//           user_id: userDetail.user.id,
//           post_id: post_id,
//           share_link: data,
//         });
//       })
//       .catch(err => {
//         err && console.log(err);
//       });
//   };

//   const RemovePost = (post_id: number) => {
//     Alert.alert('Post remove', 'Would you like to delete this post?', [
//       {
//         text: 'No',
//         onPress: () => console.log('Cancel Pressed'),
//         style: 'cancel',
//       },
//       {text: 'Yes', onPress: () => console.log('OK Pressed')},
//     ]);
//   };

//   const onBuffer = (param: OnBufferData) => {
//     console.log('onVideoBuffer', param.isBuffering);
//   };
//   const onError = (err: OnVideoErrorData) => {
//     console.log('onVideoBuffer', err);
//   };
//   type ThumbnailProps = {
//     thumbnail: string;
//   };
//   const Thumbnail: FC<ThumbnailProps> = ({thumbnail}) => {
//     return <Image source={{uri: thumbnail}} style={StyleSheet.absoluteFill} />;
//   };

//   const [postLikeCheck, setPostLikeCheck] = useState(
//     data?.like_or_not === data.postId ? true : false,
//   );

//   const GetLikeStatus = useCallback(() => {
//     if (postLikeCheck) {
//       return <Icon name="heart" color={COLORS.red} size={25} />;
//     } else {
//       return <Icon name="heart-outline" color={COLORS.black} size={25} />;
//     }
//   }, [postLikeCheck]);

//   const PostLike = async () => {
//     // setIsLoading(true)
//     try {
//       let bodyData = {
//         user_id: userDetail.user.id,
//         post_user_id: data.user_id,
//         post_id: data.postId,
//         notification: `${userDetail.user.name} like you post`,
//         thumbnail: data.thumbnail,
//       };
//       const postLikeCount = await postData('post-like', bodyData);
//       console.log(postLikeCount);
//       setLikeCount(postLikeCount.data.post_like_count);
//       setPostLikeCheck(!postLikeCheck);
//       //  setIsLoading(false)
//     } catch (error) {
//       console.log(error);
//       // setIsLoading(false)
//     }
//   };
//   return (
//     <View style={styles.container}>
//       <View style={styles.feedItem}>
//         <View style={styles.feedItemHeader}>
//           <View style={{flexDirection: 'row'}}>
//             <Image
//               source={{
//                 uri: data.avatarurl
//                   ? data.avatarurl
//                   : 'https://kreativeprimates.com/public/app_file/profile.png',
//               }}
//               style={styles.avatar}
//             />
//             <View style={{marginLeft: 10}}>
//               <Text style={heading}>{data.name}</Text>
//               <Text style={greytext}>{data.posttime}</Text>
//             </View>
//           </View>
//           <View style={{flexDirection: 'row'}}>
//             {/* <TouchableOpacity>
//             <Icon name="ellipsis-horizontal-outline" size={25} color={'grey'} />
//           </TouchableOpacity> */}

//             <TouchableOpacity onPress={() => RemovePost(data.postId)}>
//               <Icon name="close-outline" size={25} color={'grey'} />
//             </TouchableOpacity>
//           </View>
//         </View>
//         <View style={{marginHorizontal: 10, marginBottom: 10}}>
//           <InCenterConsumer>
//             {({isInCenter}: any) => (
//               <View
//                 style={{
//                   width: responsiveWidth(91),
//                   height: responsiveHeight(49),
//                 }}>
//                 {data.type == 'image' ? (
//                   <Image
//                     source={{uri: data.url}}
//                     style={[StyleSheet.absoluteFill, styles.postImage]}
//                   />
//                 ) : (
//                   <>
//                     <Thumbnail thumbnail={`${data.thumbnail}`} />
//                     <Video
//                       paused={
//                         !isFocused == false
//                           ? isInCenter
//                             ? false
//                             : true
//                           : !isFocused
//                       }
//                       ref={VideoPlayer}
//                       source={{uri: `${data.url}`}}
//                       style={[StyleSheet.absoluteFill, styles.postImage]}
//                       resizeMode="cover"
//                       playInBackground={false}
//                       muted={mute}
//                       bufferConfig={{
//                         minBufferMs: 15000,
//                         maxBufferMs: 30000,
//                         bufferForPlaybackMs: 2500,
//                         bufferForPlaybackAfterRebufferMs: 5000,
//                       }}
//                       onBuffer={onBuffer}
//                       onError={onError}
//                       repeat={true}
//                     />
//                   </>
//                 )}
//               </View>
//             )}
//           </InCenterConsumer>
//           <Text style={[greytext, {marginTop: 10, color: COLORS.black}]}>
//             {data.posttext}
//           </Text>
//           <View style={[styles.row, {marginTop: 10}]}>
//             <TouchableOpacity onPress={() => PostLike()} style={styles.rowAtt}>
//               <GetLikeStatus />
//               <Text
//                 style={[
//                   greytext,
//                   {
//                     marginTop: 2,
//                     marginLeft: 7,
//                     fontWeight: 'bold',
//                     color: COLORS.black,
//                   },
//                 ]}>
//                 {likeCount} Likes
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() =>
//                 navigation.navigate('CommentScreen', {item: data?.postId,profileImg:data?.avatarurl})
//               }
//               style={styles.rowAtt}>
//               <Icon name="chatbubble-outline" size={25} color={COLORS.black} />
//               <Text
//                 style={[
//                   greytext,
//                   {
//                     marginTop: 2,
//                     marginLeft: 7,
//                     fontWeight: 'bold',
//                     color: COLORS.black,
//                   },
//                 ]}>
//                 {data.comment} Comments
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.rowAtt}
//               onPress={() =>
//                 SharePost(`${data.url}`, `${data.posttext}`, data.postId)
//               }>
//               <Icon name="arrow-redo-outline" size={25} color={COLORS.black} />
//               <Text
//                 style={[
//                   greytext,
//                   {
//                     marginTop: 2,
//                     marginLeft: 7,
//                     fontWeight: 'bold',
//                     color: COLORS.black,
//                   },
//                 ]}>
//                 {data.share} Share
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default memo(FeedItem);

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//     alignItems: 'center',
//   },
//   feedItem: {
//     marginTop: 14,
//     width: '95%',
//     marginBottom: 20,
//     borderRadius: 10,
//     backgroundColor: COLORS.white,
//     elevation: 10,
//   },

//   feedItemHeader: {
//     padding: 10,
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },

//   avatar: {
//     width: 50,
//     height: 50,
//     borderRadius: 30,
//   },

//   postImage: {
//     alignSelf: 'center',
//     borderRadius: 7,
//     backgroundColor: 'transparent',
//     overflow: 'hidden',
//   },

//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   rowAtt: {
//     flexDirection: 'row',
//   },
// });

import React, {FC, memo, useCallback, useRef, useState} from 'react';
import {
  Image,
  StyleSheet,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from '../Colors';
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
import {postData} from '../../lib/axios';
import Share from 'react-native-share';
import {greytext, heading} from './Fonts';

interface feedItemProps {
  data: any;
  mute: boolean;
  setMute?: (e: any) => void;
}

const FeedItem: FC<feedItemProps> = ({data, mute, setMute}) => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const VideoPlayer = useRef<VideoRef>(null);
  const [likeCount, setLikeCount] = useState(data.likes);
  const {userData}: any = useAppSelector(state => state.user);
  const [userDetail] = useState(userData);

  const SharePost = (dataUrl: string, message: string, post_id: number) => {
    const options = {
      message: `${message}`,
      url: `${dataUrl}`,
      subject: `${userDetail.user.name} has shared a post with you.`,
    };
    Share.open(options)
      .then(async () => {
        await postData('share-post', {
          user_id: userDetail.user.id,
          post_id: post_id,
          share_link: dataUrl,
        });
      })
      .catch(err => err && console.log(err));
  };

  const RemovePost = (post_id: number) => {
    Alert.alert('Post remove', 'Would you like to delete this post?', [
      {text: 'No', style: 'cancel'},
      {text: 'Yes', onPress: () => console.log('Delete Post:', post_id)},
    ]);
  };

  const [postLikeCheck, setPostLikeCheck] = useState(
    data?.like_or_not === data.postId ? true : false,
  );

  const GetLikeStatus = useCallback(() => {
    return postLikeCheck ? (
      <Icon name="heart" color={COLORS.red} size={24} />
    ) : (
      <Icon name="heart-outline" color={COLORS.black} size={24} />
    );
  }, [postLikeCheck]);



  const PostLike = async () => {
    try {
      let bodyData = {
        user_id: userDetail.user.id,
        post_user_id: data.user_id,
        post_id: data.postId,
        notification: `${userDetail.user.name} like your post`,
        thumbnail: data.thumbnail,
      };
      const postLikeCount = await postData('post-like', bodyData);
      setLikeCount(postLikeCount?.data?.post_like_count);
      setPostLikeCheck(!postLikeCheck);
    } catch (error) {
      console.log(error);
    }
  };

  const Thumbnail = ({thumbnail}: {thumbnail: string}) => (
    <Image source={{uri: thumbnail}} style={StyleSheet.absoluteFill} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image
              source={{
                uri:
                  data.avatarurl ||
                  'https://kreativeprimates.com/public/app_file/profile.png',
              }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.name}>{data.name}</Text>
              <Text style={styles.subText}>
                {data?.show_title || 'Category'} •{' '}
                {data?.department || 'Department'}
              </Text>
              <Text style={styles.time}>{data.posttime}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => RemovePost(data.postId)}>
            <Icon name="close-outline" size={28} color={COLORS.grey} />
          </TouchableOpacity>
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          <InCenterConsumer>
            {({isInCenter}: any) => (
              <View style={styles.mediaContainer}>
                {data.type === 'image' ? (
                  <Image
                    source={{uri: data.url}}
                    style={[StyleSheet.absoluteFill, styles.media]}
                  />
                ) : (
                  <>
                    <Thumbnail thumbnail={`${data?.thumbnail}`} />
                    <Video
                      paused={!isFocused ? true : !isInCenter}
                      ref={VideoPlayer}
                      source={{uri: `${data.url}`}}
                      style={[StyleSheet.absoluteFill, styles.media]}
                      resizeMode="cover"
                      muted={mute}
                      repeat
                    />
                  </>
                )}
              </View>
            )}
          </InCenterConsumer>
          {data.posttext ? (
            <Text style={styles.caption}>{data.posttext}</Text>
          ) : null}
        </View>

        {/* ACTIONS */}
        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={PostLike} style={styles.action}>
            <GetLikeStatus />
            <Text style={styles.actionText}>{likeCount} Likes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('CommentScreen', {
                item: data?.postId,
                profileImg: data?.avatarurl,
              })
            }
            style={styles.action}>
            <Icon name="chatbubble-outline" size={24} color={COLORS.black} />
            <Text style={styles.actionText}>{data.comment} Comments</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.action}
            onPress={() => SharePost(data.url, data.posttext, data.postId)}>
            <Icon name="arrow-redo-outline" size={24} color={COLORS.black} />
            <Text style={styles.actionText}>{data.share} Shares</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default memo(FeedItem);

const styles = StyleSheet.create({
  container: {alignItems: 'center', width: '100%'},
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginTop: 14,
    width: '95%',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    paddingBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  userInfo: {flexDirection: 'row', alignItems: 'center'},
  avatar: {width: 50, height: 50, borderRadius: 25, marginRight: 10},
  name: {
    fontSize: responsiveFontSize(2.1),
    fontWeight: 'bold',
    color: COLORS.black,
  },
  subText: {fontSize: responsiveFontSize(1.5), color: COLORS.grey},
  time: {fontSize: responsiveFontSize(1.4), color: COLORS.grey},
  content: {marginTop: 8},
  mediaContainer: {
    width: responsiveWidth(91),
    height: responsiveHeight(45),
    alignSelf: 'center',
    borderRadius: 8,
    overflow: 'hidden',
  },
  media: {borderRadius: 8, backgroundColor: '#f5f5f5'},
  caption: {
    marginTop: 8,
    marginHorizontal: 14,
    fontSize: responsiveFontSize(1.8),
    color: COLORS.black,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingHorizontal: 8,
  },
  action: {flexDirection: 'row', alignItems: 'center'},
  actionText: {
    marginLeft: 6,
    fontWeight: '600',
    color: COLORS.black,
    fontSize: responsiveFontSize(1.7),
  },
});
