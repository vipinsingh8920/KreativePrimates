import {
  ScrollView,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  View,
} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
import Header from '../../component/Header';
import COLORS from '../../component/Colors';
import NotificationData from './NotificationData';
import {getData} from '../../lib/axios';
import {useAppSelector} from '../../redux/hooks';
import Loader from '../../component/Loader';
import NoData from '../../component/NoData';
let loaderMore = true;
const NotificationScreen = () => {
  const {userData}: any = useAppSelector(state => state.user);
  console.log(userData);
  //pagination
  const [isloading, setIsLoading] = useState(false);
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const listFooterComponent = useCallback(() => {
    return <ActivityIndicator size="large" />;
  }, []);

  const fetchNotification = async () => {
    let query = `?page=${skip}`;
    try {
      setIsLoading(true);
      const notification_result = await getData(`notification${query}`);
      if (notification_result.data.length == 0) {
        setShowLoader(false);
        loaderMore = false;
      }
      if (notification_result.data.length != 0) {
        setData([...data, ...notification_result.data]);
        setSkip(skip + 1);
        setShowLoader(false);
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotification();
  }, []);
  const onEndReached = () => {
    if (loaderMore) {
      fetchNotification();
      setShowLoader(true);
    }
  };
  const keyExtractor = useCallback((item: any) => item.posts, []);

  //pagination

  return (
    <View style={{backgroundColor: COLORS.white, flexGrow: 1}}>
      <Header name={'Notification'} />
      {!isloading && data.length === 0 ? (
        <NoData />
      ) : (
        <View style={{marginHorizontal: 15, marginTop: 23}}>
          <FlatList
            data={data}
            onEndReached={onEndReached}
            listFooterComponent={showLoader && listFooterComponent}
            renderItem={({item, index}) => (
              <NotificationData data={item} index={index} />
            )}
            keyExtractor={keyExtractor}
          />
        </View>
      )}
      <Loader visible={isloading} />
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({});
