import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {greytext, heading} from './Fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import {useIsFocused} from '@react-navigation/native';
import Divider from './Divider';
import {useNavigation} from '@react-navigation/native';
import COLORS from '../Colors';
import SearchBox from '../../main/search/SearchBox';
import {getData} from '../../lib/axios';
import Loader from '../Loader';
import moment from 'moment';

let loaderMore = true;
let loaderMore2 = true;
const Chat = () => {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [isloading, setIsLoading] = useState(false);
  const [searchUser, setSearchUser] = useState(false);
  const [loadSearch, setLoadSearch] = useState(false);
  const isFocus = useIsFocused();
  useEffect(() => {
    setSearchUser(false);
    const delayDebounceFn = setTimeout(() => {
      if (search.trim() != '') {
        callSearch();
      }
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const callSearch = async () => {
    await setSkip(0);
    await setSearchUser(true);
    await setLoadSearch(!loadSearch);
  };

  //pagination
  const [data, setData] = useState<any>([]);
  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState<boolean>(false);

  const fetchFriend = async () => {
    setIsLoading(true);
    let query = `?page=${skip}`;
    try {
      let comment_result = [];
      if (searchUser) {
        comment_result = await getData(`friend-list${query}`);
      } else {
        comment_result = await getData(`friend-list${query}`);
      }
      if (comment_result?.data?.length == 0) {
        setShowLoader(false);
        setIsLoading(false);
        loaderMore = false;
      }
      if (comment_result?.data?.length != 0) {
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
    fetchFriend();
  }, []);

  const onEndReached = () => {
    if (loaderMore) {
      fetchFriend();
      setShowLoader(true);
    }
  };
  const ListFooterComponent = useCallback(() => {
    return showLoader && <ActivityIndicator size="large" />;
  }, []);
  
  const [data_online, setData_online] = useState<any>([]);
  const [skip_online, setSkip_online] = useState(1);
  const [showLoader_online, setShowLoader_online] = useState<boolean>(false);
  const fetchFriend_online = async () => {
    let query_online = `?page=${skip_online}`;

    try {
      const comment_result_online = await getData(
        `all-online-friend${query_online}`,
      );
      if (comment_result_online.data.length == 0) {
        setShowLoader_online(false);
        setIsLoading(false);
        loaderMore2 = false;
      }
      if (comment_result_online.data.length != 0) {
        setData_online([...data_online, ...comment_result_online.data]);
        setSkip_online(skip_online + 1);
        setShowLoader_online(false);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFriend_online();
  }, [isFocus]);

  const onEndReached_online = () => {
    if (loaderMore2) {
      fetchFriend_online();
    }
  };
  const ListFooterComponent_onine = useCallback(() => {
    return showLoader_online && <ActivityIndicator size="large" />;
  }, []);
  //pagination

  return (
    <View style={styles.container}>
      <View style={styles.headerSec} />
      <View style={{paddingHorizontal: 14}}>
        <ScrollView contentContainerStyle={{marginTop: 20}}>
          <View>
            <View style={styles.row}>
              <ScrollView horizontal>
                <TouchableOpacity>
                  <Icon
                    name="camera-outline"
                    size={30}
                    color={'#a5a195'}
                    style={{
                      backgroundColor: '#f5efe3',
                      padding: 22,
                      borderRadius: 50,
                      margin: 5,
                      marginLeft: 10,
                    }}
                  />
                </TouchableOpacity>
                <FlatList
                  data={data_online}
                  horizontal
                  scrollEnabled={false}
                  listFooterComponent={ListFooterComponent_onine}
                  onEndReached={onEndReached_online}
                  renderItem={({item}) => {
                    return(
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('ChatScreen', {data: item})
                      }>
                      <Image
                        source={{uri: item.profile}}
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: 50,
                          margin: 5,
                          borderColor: 'grey',
                          borderWidth: 2,
                        }}
                      />
                      <View
                        style={{
                          borderRadius: 10,
                          position: 'absolute',
                          bottom: 7,
                          left: 64,
                          width: 14,
                          height: 14,
                          backgroundColor: COLORS.green,
                        }}
                      />
                    </TouchableOpacity>
                  )}}
                />
              </ScrollView>
            </View>
            <SearchBox search={search} setSearch={setSearch} />

            <FlatList
              data={data}
              contentContainerStyle={{paddingBottom: 250, marginTop: 10}}
              scrollEnabled={false}
              listFooterComponent={ListFooterComponent}
              onEndReached={onEndReached}
              renderItem={({item}) => {
              
                return (
                  <>
                    <TouchableOpacity
                      key={item.id}
                      onPress={() =>
                        navigation.navigate('ChatScreen', {data: item})
                      }
                      style={styles.chatItem}>
                      <Image
                        source={{
                          uri: item.profile
                            ? item.profile
                            : 'https://static.vecteezy.com/system/resources/thumbnails/000/439/863/small/Basic_Ui__28186_29.jpg',
                        }}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 50,
                          margin: 5,
                          borderColor: 'grey',
                          borderWidth: 2,
                        }}
                      />
                      <View
                        style={{
                          marginLeft: 10,
                          width: '75%',
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                        <View>
                          <Text
                            style={[
                              greytext,
                              {
                                color: '#000000',
                                fontWeight: 'bold',
                                marginTop: 10,
                              },
                            ]}>
                            {item.name ? item.name : 'User'}
                          </Text>
                          <Text style={greytext}>{item.lastmsg}</Text>
                        </View>
                        <View>
                          {item.type == 'chat' && (
                            <Text style={[greytext, {marginTop: 10}]}>
                              {moment(item.lastonline).fromNow()}
                            </Text>
                          )}
                        </View>
                      </View>
                    </TouchableOpacity>
                    <Divider />
                  </>
                );
              }}
            />
          </View>
        </ScrollView>
      </View>
      <Loader visible={isloading} />
    </View>
  );
};

export default Chat;

const styles = StyleSheet.create({
  container: {
    height: Dimensions.get('screen').height,
    backgroundColor: '#ffffff',
  },
  headerSec: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    backgroundColor: COLORS.logoColor2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'space-between',
  },

  chatItem: {
    flexDirection: 'row',
  },
});
