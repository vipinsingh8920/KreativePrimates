import {
  Text,
  FlatList,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import COLORS from '../../component/Colors';
import {commentStyle} from './Style';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';

//import Comments from '../../../components/Comments'
import {getData, postData} from '../../lib/axios';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../component/RootStackParamList';
import {useAppSelector} from '../../redux/hooks';
import Header from '../../component/Header';
import Loader from '../../component/Loader';
import Comments from '../../component/Comments';

interface CommentScreenProps {
  route: any;
  navigation: StackNavigationProp<RootStackParamList, 'CommentScreen'>;
}

let loaderMore = true;
const CommentScreen = ({navigation, route}: CommentScreenProps) => {
  const {userData}: any = useAppSelector(state => state.user);
  const [userDetail] = useState(userData);
  const [isloading, setIsLoading] = useState(false);

  const [comment, setComment] = useState('');
  const [commentId, setCommentId] = useState(0);
  const [replyingUserId, setReplyingUserId] = useState('');
  const [height, setHeight] = useState(50);
  //pagination
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState<boolean>(false);

  const fetchComment = async () => {
    setIsLoading(true);
    let query = `?page=${skip}&postId=${route?.params?.item}`;

    try {
      const comment_result = await getData(`all-comment${query}`);

      if (comment_result?.data?.length == 0) {
        setShowLoader(false);
        setIsLoading(false);
        loaderMore = false;
      }
      if (comment_result.data.length != 0) {
        setData([...data, ...comment_result.data]);
        setSkip(skip + 1);
        setShowLoader(false);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    fetchComment();
  }, []);

  const onEndReached = () => {
    if (loaderMore) {
      fetchComment();
      setShowLoader(true);
    }
  };
  //pagination

  const [focusedInput, setFocusedInput] = useState(true);

  const DoComment = async () => {
    setIsLoading(true);
    const comment_data = {
      post_id: route?.params?.item,
      comment,
      reply_id: commentId,
    };
    try {
      const result = await postData('do-comment', comment_data);
      console.log(result.data[0]);
      setData([result.data[0], ...data]);

      setIsLoading(false);
      setComment('');
      setCommentId(0);
    } catch (error) {
      setIsLoading(false);
      setComment('');
    }
  };

  function ItemSeparatorComponent() {
    return <View style={commentStyle.separator} />;
  }
  const replyToClose = () => {
    setCommentId(0);
    setComment('');
    setReplyingUserId('');
  };

  const removeComment = async (id: number) => {
    setIsLoading(true);
    try {
      await getData(`comment-delete?id=${id}`);
      let removeData = data.filter((val: any) => {
        if (val.id !== id) {
          return val;
        }
      });
      setData(removeData);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  type CommentsRenderProps = {
    index: number;
    item: any;
  };

  const CommentsRender = useCallback(
    ({index, item}: {index: number; item: any}) => {
      return (
        <Comments
          index={index}
          post_user_id={route.params.item}
          item={item}
          commentLikeOrNot={
            item?.comment_likes?.comment_id === item.id ? true : false
          }
          user_id={userDetail.user.id}
          user_name={userDetail.user.name}
          setComment={setComment}
          setCommentId={setCommentId}
          setReplyingUserId={setReplyingUserId}
          removeComment={removeComment}
          setIsLoading={setIsLoading}
          profileImg={route?.params?.profileImg}
        />
      );
    },
    [],
  );

  const ListFooterComponent = useCallback(() => {
    return showLoader && <ActivityIndicator size="large" />;
  }, []);


  return (
    <View style={{flex: 1, backgroundColor: COLORS.white}}>
      <Header name={'Comment'} />

      <View style={commentStyle.body}>
        <FlatList
          data={data}
          renderItem={CommentsRender}
          listFooterComponent={ListFooterComponent}
          onEndReached={onEndReached}
          keyExtractor={(item: any) => item.id}
          ItemSeparatorComponent={ItemSeparatorComponent}
        />
        {commentId > 0 && (
          <View style={{alignItems: 'center'}}>
            <View
              style={{
                borderRadius: 4,
                width: '80%',
                alignItems: 'center',
                height: 40,
                backgroundColor: COLORS.transprant,
              }}>
              <View
                style={{
                  width: '90%',
                  height: 40,
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text style={{color: COLORS.black}}>
                  Replying to {replyingUserId}
                </Text>
                <TouchableOpacity onPress={() => replyToClose()}>
                  <AntDesign name={'close'} size={20} color={COLORS.black} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        <View style={commentStyle.commentBox}>
          <View style={commentStyle.avatar}>
            <Image
              source={{uri: userData?.user?.user_detail?.profile_img}}
              style={commentStyle.avatarImg}
            />
          </View>
          <View>
            <TextInput
              placeholder="Write something to say."
              placeholderTextColor={COLORS.black}
              multiline={true}
              onContentSizeChange={e =>
                setHeight(e.nativeEvent.contentSize.height)
              }
              style={commentStyle.commentInput}
              value={comment}
              autoFocus={focusedInput}
              onChangeText={val => setComment(val)}
            />
          </View>

          <TouchableOpacity
            style={commentStyle.sendButton}
            onPress={() => DoComment()}>
            <FontAwesome
              name="send"
              size={responsiveFontSize(3.5)}
              color={COLORS.black}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Loader visible={isloading} />
    </View>
  );
};

export default CommentScreen;
