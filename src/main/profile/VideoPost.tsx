import {
  StyleSheet,
  ActivityIndicator,
  FlatList,
  View,
  TouchableOpacity,
  ImageBackground,
  Image,
  Modal,
  Text,
  Dimensions
} from 'react-native';
import React, {useState, useEffect, memo, useCallback, useRef} from 'react';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';

import {getData} from '../../lib/axios';

import COLORS from '../../component/Colors';
import Loader from '../../component/Loader';
import PostsSkeleton from './PostsSkeleton';
import FeedItemViewer from './FeedItemViewer';
import {
  OffsetYProvider,
  IndexProvider,
} from '@n1ru4l/react-in-center-of-screen';

let loaderMore = true;

const {height} = Dimensions.get('window');



const VideoPost = ({userId,user}) => {
  const navigation = useNavigation();

  //pagination
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showRender, setShowRender] = useState(false);
  const [mute, setMute] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const listFooterComponent = useCallback(() => {
    return <ActivityIndicator size="large" />;
  }, []);
  //pagination

  const flatListRef = useRef(null);

  useEffect(() => {
    if (showRender && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current.scrollToOffset({
          offset: height * currentIndex,
          animated: false,
        });
      }, 100);
    }
  }, [showRender]);

  const fetchVideo = async () => {
    let query = `?page=${skip}`;
    try {
      const image_result = await getData(
        `all-post-video${query}&user_id=${userId}`,
      );
      console.log(image_result);
      if (image_result.data.length == 0) {
        setShowLoader(false);
        loaderMore = false;
      }
      if (image_result.data.length != 0) {
        setData([...data, ...image_result.data]);
        setSkip(skip + 1);
        setShowLoader(false);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setShowLoader(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchVideo();
  }, []);

  const onEndReached = () => {
    if (loaderMore) {
      fetchVideo();
      setShowLoader(true);
    }
  };

  const VideoRender = ({item, index}) => {
    return (
      <View key={`post${index}`} style={{margin: 2}}>
        <TouchableOpacity
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}
          onPress={() => {
            setCurrentIndex(index);
            setShowRender(true);
          }}
          >
          <ImageBackground source={{uri: `${item.thumbnail}`}}>
            <View
              style={{
                width: responsiveWidth(32),
                height: responsiveHeight(18),
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: COLORS.transprant,
              }}>
              <AntDesign
                name="playcircleo"
                color={COLORS.white}
                size={responsiveFontSize(5)}
              />
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{flex: 1}}>
      {loading ? (
        <PostsSkeleton />
      ) : !loading && data.length === 0 ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../assets/nopost.png')}
            style={styles.img}
          />
        </View>
      ) : (
        <FlatList
          data={data}
          renderItem={VideoRender}
          numColumns={3}
          onEndReached={onEndReached}
          ListFooterComponent={showLoader && listFooterComponent}
        />
      )}
      <Modal visible={showRender} animationType="slide" transparent={true}>
        <View style={{flex: 1, backgroundColor: COLORS.white}}>
          <View style={styles.header}>
            <AntDesign
              name={'arrowleft'}
              size={30}
              color={COLORS.black}
              style={{marginLeft: 10, padding: 5}}
              onPress={() => setShowRender(false)}
            />
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                width: responsiveWidth(70),
              }}>
              <Text style={styles.posttxt}>Posts</Text>
            </View>
          </View>

          <FlatList
            ref={flatListRef}
            data={data}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <IndexProvider index={index}>
                {() => (
                  <FeedItemViewer
                    data={item}
                    mute={mute}
                    setMute={setMute}
                    setShowRender={setShowRender}
                    type={'video'}
                    user={user}
                  />
                )}
              </IndexProvider>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

export default memo(VideoPost);

const styles = StyleSheet.create({
  img: {
    height: responsiveHeight(25),
    width: responsiveWidth(50),
    marginTop: responsiveHeight(-10),
  },
  header: {
    height: responsiveHeight(6),
    width: responsiveWidth(100),
    flexDirection: 'row',
    marginTop: responsiveHeight(6),
  },
  posttxt: {
    color: COLORS.dark,
    padding: responsiveWidth(2),
    padding: 7,
    fontSize: responsiveFontSize(2.5),
    fontWeight: '800',
  },
});
