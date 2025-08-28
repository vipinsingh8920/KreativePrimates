import {
  StyleSheet,
  ActivityIndicator,
  FlatList,
  View,
  Image,
  TouchableOpacity,
  Text,
  Dimensions,
  Modal,
  Platform,
} from 'react-native';
import React, {useState, memo, useEffect, useCallback, useRef} from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  OffsetYProvider,
  IndexProvider,
} from '@n1ru4l/react-in-center-of-screen';
import {getData} from '../../lib/axios';
import FeedItemViewer from './FeedItemViewer';
import COLORS from '../../component/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Loader from '../../component/Loader';
import {Skeleton} from '@rneui/themed';
import PostsSkeleton from './PostsSkeleton';

let loaderMore = true;

const {height} = Dimensions.get('window');

const ImagePost = ({userId,user}) => {
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [showRender, setShowRender] = useState(false);
  const [mute, setMute] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const listFooterComponent = useCallback(() => {
    return <ActivityIndicator size="large" />;
  }, []);

  const fetchImage = async () => {
    let query = `?page=${skip}`;
    try {
      const image_result = await getData(
        `all-post-image${query}&user_id=${userId}`,
      );

      if (image_result?.data?.length == 0) {
        setShowLoader(false);
        loaderMore = false;
      }
      if (image_result?.data?.length !== 0) {
        setData(prev => [...prev, ...image_result.data]);
        setSkip(prev => prev + 1);
        setShowLoader(false);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchImage();
  }, []);

  const onEndReached = () => {
    if (loaderMore) {
      fetchImage();
      setShowLoader(true);
    }
  };

  const imagesRender = useCallback(({item, index}) => {
    return (
      <View key={`${index}`} style={{margin: 2}}>
        <TouchableOpacity
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}
          onPress={() => {
            setCurrentIndex(index);
            setShowRender(true);
          }}>
          <Image
            source={{uri: `${item.image}`}}
            style={{
              width: responsiveWidth(32),
              height: responsiveHeight(18),
            }}
          />
        </TouchableOpacity>
      </View>
    );
  }, []);


  return (
    <View style={{flex: 1}}>
      {loading && <PostsSkeleton />}

      {!loading && data?.length === 0 && (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../assets/nopost.png')}
            style={{
              height: responsiveHeight(25),
              width: responsiveWidth(50),
              marginTop: responsiveHeight(-10),
            }}
          />
        </View>
      )}

      {!loading && data?.length > 0 && (
        <FlatList
          data={data}
          renderItem={imagesRender}
          numColumns={3}
          onEndReached={onEndReached}
          ListFooterComponent={showLoader && listFooterComponent}
          key={'real'}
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
                    type={'image'}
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

export default memo(ImagePost);

const styles = StyleSheet.create({
  header: {
    height: responsiveHeight(6),
    width: responsiveWidth(100),
    flexDirection: 'row',
    marginTop:Platform.OS==='ios'? responsiveHeight(6):responsiveHeight(0),
  },
  posttxt: {
    color: COLORS.dark,
    padding: responsiveWidth(2),
    padding: 7,
    fontSize: responsiveFontSize(2.5),
    fontWeight: '800',
  },
});
