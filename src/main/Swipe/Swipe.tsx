import {
  View,
  Text,
  Animated,
  PanResponder,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import SwipeCard from './SwipeCard';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Header2 from '../../component/Header2';
import COLORS from '../../component/Colors';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import Modal from 'react-native-modal';
import {getData, postData} from '../../lib/axios';
import Loader from '../../component/Loader';
import {showSuccess} from '../../component/showMessage';
import firestore from '@react-native-firebase/firestore';
import {useAppSelector} from '../../redux/hooks';

let loaderMore = true;
const Swipe = () => {
  const [isDetailVisible, setDetailVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const [isloading, setIsLoading] = useState(false);
  const [swipeUserData, setSwipeUserData] = useState<any>([]);
  const [swipeDirection, setSwipeDirection] = useState<string>('');

  const [search, setSearch] = useState('');
  const [allUser, setAllUser] = useState({
    All: false,
    Actor: false,
    Scripter: false,
    Director: false,
    Producer: false,
  });
  const allData = [
    {
      image: require('./images/swip1.jpg'),
      id: 1,
      title: 'Amelia',
      username: '@amelia',
      department: 'Actor',
    },
    {
      image: require('./images/swip5.jpg'),
      id: 2,
      title: 'Atticus',
      username: '@atticus',
      department: 'Scripter',
    },
    {
      image: require('./images/swip2.jpg'),
      id: 3,
      title: 'Abigail',
      username: '@abigail',
      department: 'Producer',
    },
    {
      image: require('./images/swip3.jpg'),
      id: 4,
      title: 'Aurora',
      username: '@aurora',
      department: 'Director',
    },
    {
      image: require('./images/swip7.jpg'),
      id: 5,
      title: 'Advik',
      username: '@advik',
      department: 'Actor',
    },
    {
      image: require('./images/swip4.jpg'),
      id: 6,
      title: 'Eleanor',
      username: '@eleanor',
      department: 'Director',
    },
    {
      image: require('./images/swip6.jpg'),
      id: 7,
      title: 'Finn',
      username: '@finn',
      department: 'Scripter',
    },
    {
      image: require('./images/swip9.jpg'),
      id: 8,
      title: 'Alice',
      username: '@alice',
      department: 'Producer',
    },
    {
      image: require('./images/swip10.jpg'),
      id: 9,
      title: 'Luna',
      username: '@luna',
      department: 'Actor',
    },
    {
      image: require('./images/swip11.jpg'),
      id: 10,
      title: 'Olivia',
      username: '@oliva',
      department: 'Scripter',
    },
    {
      image: require('./images/swip8.jpg'),
      id: 11,
      title: 'Felix',
      username: '@felix',
      department: 'Actor',
    },
  ];
  const [data, setData] = useState(allData);

  const searchFunction = async () => {
    try {
      if (search.trim() != '') {
        setIsLoading(true);
        const result = await getData(`search-user?search=${search}`);
        setIsLoading(false);
        setData(result.data);
        console.log(result.data);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const sendRequest = async (data: any) => {
    try {
      setIsLoading(true);
      const result = await postData('send-request', {friendid: data.id});
      setIsLoading(false);
      showSuccess(result.message);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const swipe = useRef(new Animated.ValueXY()).current;
  const rotate = useRef(new Animated.Value(0)).current;

  const panResponser = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, {dx, dy}) => {
      console.log('dx:' + dx + ' dy:' + dy);
      swipe.setValue({x: dx, y: dy});
    },

    onPanResponderRelease: (_, {dx, dy}) => {
      console.log('released:' + 'dx:' + dx + ' dy:' + dy);
      let isActionActive = Math.abs(dx) > 200;
      if (isActionActive) {
        sendRequest(swipeUserData);
        Animated.timing(swipe, {
          toValue: {x: 500 * dx, y: dy},
          useNativeDriver: true,
          duration: 500,
        }).start(removeCard);
      } else {
        Animated.spring(swipe, {
          toValue: {x: 0, y: 0},
          useNativeDriver: true,
          friction: 5,
        }).start();
      }
    },
  });

  const removeCard = useCallback(() => {
    setData(prepState => prepState?.slice(1));
    swipe.setValue({x: 0, y: 0});
  }, [swipe]);

  const handelSelection = useCallback(
    (direction: any) => {
      console.log(swipeUserData);
      Animated.timing(swipe, {
        toValue: {x: direction * 500, y: 0},
        useNativeDriver: true,
        duration: 500,
      }).start(removeCard);
    },
    [removeCard],
  );

  //pagination

  const [skip, setSkip] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const listFooterComponent = useCallback(() => {
    return <ActivityIndicator size="large" />;
  }, []);

  const fetchUser = async () => {
    let query = `?page=${skip}`;
    try {
      setIsLoading(true);
      const all_user_result = await getData(`get-all-user${query}`);
      console.log(`get-all-user${query}`);
      setData(all_user_result.data);
      //   if(all_user_result.data.length==0){
      //     setShowLoader(false)
      //     loaderMore = false;
      //      }
      // if(all_user_result.data.length!=0){
      // setData([...data, ...all_user_result.data])
      // setSkip(skip+1);
      // setShowLoader(false);
      // }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);
  const onEndReached = () => {
    if (loaderMore) {
      fetchUser();
      setShowLoader(true);
    }
  };
  const keyExtractor = useCallback((item: any) => item.posts, []);

  //pagination

  useEffect(() => {
    // if (!data.length) {
    //   setData(allData);
    // }
  }, [data]);
  return (
    <View style={{flex: 1}}>
      <Header2
        allUser={allUser}
        setAllUser={setAllUser}
        name={'Search user'}
        search={search}
        setSearch={setSearch}
        searchFunction={searchFunction}
      />
      {data
        ?.map((item, index) => {
          let isFirst = index === 0;
          let dragHanlders = isFirst ? panResponser.panHandlers : {};
          return (
            <SwipeCard
              item={item}
              rotate={rotate}
              isFirst={isFirst}
              swipe={swipe}
              swipeUserData={setSwipeUserData}
              swipeDirection={setSwipeDirection}
              {...dragHanlders}
            />
          );
        })
        .reverse()}

      <View
        style={{
          width: '100%',
          position: 'absolute',
          height: 100,
          bottom: 0,
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            backgroundColor: '#fff',
            elevation: 5,
            borderRadius: 30,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => {
            handelSelection(-1);
          }}>
          <FontAwesome
            name="close"
            color={COLORS.red}
            size={responsiveFontSize(5)}
          />
        </TouchableOpacity>

        {/* <TouchableOpacity
            style={{
              width: 60,
              height: 60,
              backgroundColor: '#fff',
              elevation: 5,
              borderRadius: 30,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => 
            setDetailVisible(!isDetailVisible)
            }>
            <FontAwesome name="info-circle" color={COLORS.bag10Bg} size={responsiveFontSize(5)} />
          </TouchableOpacity> */}

        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            backgroundColor: '#fff',
            elevation: 5,
            borderRadius: 30,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => {
            handelSelection(1);
          }}>
          <FontAwesome
            name="heart"
            color={COLORS.green}
            size={responsiveFontSize(5)}
          />
        </TouchableOpacity>
      </View>

      <Modal isVisible={isDetailVisible}>
        <View style={{flex: 1}}>
          <TouchableOpacity onPress={() => setDetailVisible(!isDetailVisible)}>
            <Text style={{color: COLORS.white}}>back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{marginTop: 20}}
            onPress={() => setImageVisible(true)}>
            <Text style={{color: COLORS.white}}>View</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <Modal isVisible={imageVisible}>
        <View style={{flex: 1}}>
          <View
            style={{flex: 1, backgroundColor: COLORS.white, borderRadius: 7}}>
            <View style={{margin: 10}}>
              <TouchableOpacity onPress={() => setImageVisible(!imageVisible)}>
                <FontAwesome
                  name="close"
                  color={COLORS.black}
                  size={responsiveFontSize(3.8)}
                />
              </TouchableOpacity>
            </View>
            <View style={{backgroundColor: COLORS.white}}></View>
          </View>
        </View>
      </Modal>
      <Loader visible={isloading} />
    </View>
  );
};

export default Swipe;
