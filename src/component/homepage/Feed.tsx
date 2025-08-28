import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import SearchBox from './SearchBox';
import COLORS from '../Colors';
import FeedItem from './FeedItem';
import {Camera} from 'react-native-vision-camera';
import {useIsFocused} from '@react-navigation/native';
import {
  OffsetYProvider,
  IndexProvider,
} from '@n1ru4l/react-in-center-of-screen';
import {getData} from '../../lib/axios';

const {height: windowHeight} = Dimensions.get('window');

const boxHeight = windowHeight - 200;

let loaderMore = true;

const Feed = ({navigation}) => {
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const checkPermission = async () => {
    await Camera.requestCameraPermission();
    await Camera.requestMicrophonePermission();
  };
  const [mute, setMute] = useState<boolean>(true);
  useEffect(() => {
    checkPermission();
  }, []);
  const isFocused = useIsFocused();
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const postData = await getData(`home-page-post`);
      setData(postData?.data);
      setRefreshing(false);
    } catch (error) {
      setRefreshing(false);
      console.log(error);
    }
  }, []);

  //get feed
  //pagination
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState<boolean>(false);
  const listFooterComponent = useCallback(() => {
    if (showLoader) {
      return null;
    } else {
      return <ActivityIndicator size="large" />;
    }
  }, []);
  //pagination
  const fetchPost = async () => {
    let query = `?page=${skip}`;
    try {
      const postData = await getData(`home-page-post${query}`);
      console.log('object',postData)
      if (postData.data.length == 0) {
        setShowLoader(false);
        loaderMore = false;
      }
      if (postData.data.length != 0) {
        setData([...data, ...postData.data]);
        setSkip(skip + 1);
        setShowLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchPost();
  }, [isFocused]);

  const onEndReached = () => {
    if (loaderMore) {
      fetchPost();
      setShowLoader(true);
    }
  };
  //get feed

  return (
    <View style={styles.container}>
      <View style={styles.headerSec}>
        <SearchBox uname={'Jacob'} />
      </View>
      <OffsetYProvider
        columnsPerRow={1}
        listItemHeight={boxHeight}
        centerYStart={0}
        centerYEnd={windowHeight - 200}>
        {({setOffsetY}: any) => (
          <FlatList
            data={data}
            //data={feeds.feed}
            refreshing={refreshing}
            onScroll={ev => {
              setOffsetY(ev.nativeEvent.contentOffset.y);
            }}
            onEndReached={onEndReached}
            onRefresh={onRefresh}
            ListFooterComponent={listFooterComponent}
            contentContainerStyle={{paddingBottom: 280}}
            renderItem={({index, item}) => (
              <IndexProvider index={index}>
                {() => (
                  <FeedItem
                    data={item}
                    mute={mute}
                    setMute={setMute}
                    navigation={navigation}
                  />
                )}
              </IndexProvider>
            )}
          />
        )}
      </OffsetYProvider>
    </View>
  );
};

export default Feed;

const styles = StyleSheet.create({
  container: {
    height: Dimensions.get('screen').height,
    backgroundColor: '#ffffff',
  },

  headerSec: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 20,
    backgroundColor: COLORS.logoColor2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },
});
