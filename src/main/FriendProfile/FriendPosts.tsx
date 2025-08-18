import {
  StyleSheet,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  Text,
  Dimensions,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import Feed from '../../component/homepage/Feed';
import FeedItem from '../../component/homepage/FeedItem';
import {
  OffsetYProvider,
  IndexProvider,
} from '@n1ru4l/react-in-center-of-screen';
import COLORS from '../../component/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import FeedItemViewer from '../profile/FeedItemViewer';

const {height} = Dimensions.get('window');

let data = [
  {
    avatarurl:
      'https://kreativonetwork.com/appApi/app_file/profileImg/profile.png',
    comment: '1',
    like_or_not: 24,
    likes: '1',
    name: 'Vipin singh',
    postId: 24,
    posttext: 'Hello directors',
    posttime: '3d ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175343494525072025.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175343494525072025.png',
    user_id: 65,
  },
  {
    avatarurl:
      'https://kreativonetwork.com/appApi/app_file/profileImg/profile.png',
    comment: '0',
    like_or_not: 23,
    likes: '1',
    name: 'Vipin singh',
    postId: 23,
    posttext: 'Hello directors',
    posttime: '3d ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175343492725072025.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175343492725072025.png',
    user_id: 65,
  },
  {
    avatarurl:
      'https://kreativonetwork.com/appApi/app_file/profileImg/profile.png',
    comment: '0',
    like_or_not: 0,
    likes: '0',
    name: 'vipin singh',
    postId: 22,
    posttext: 'Developer test',
    posttime: '1w ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175266512916072025.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175266512916072025.png',
    user_id: 61,
  },
  {
    avatarurl:
      'https://kreativonetwork.com/appApi/app_file/profileImg/profile.png',
    comment: '0',
    like_or_not: 0,
    likes: '0',
    name: 'vipin singh',
    postId: 19,
    posttext: 'App developer findd a intern',
    posttime: '3w ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175162325804072025.jpg',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175162325804072025.jpg',
    user_id: 61,
  },
  {
    avatarurl:
      'https://kreativonetwork.com/appApi/app_file/profileImg/profile.png',
    comment: '0',
    like_or_not: 0,
    likes: '0',
    name: 'vipin singh',
    postId: 18,
    posttext: 'Hello I am developer',
    posttime: '3w ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175161046704072025.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_175161046704072025.png',
    user_id: 61,
  },
  {
    avatarurl:
      'https://kreativonetwork.com/appApi/app_file/profileImg/profile.png',
    comment: '1',
    like_or_not: 0,
    likes: '3',
    name: 'Rohan',
    postId: 17,
    posttext: null,
    posttime: '6 months ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_173799987727012025.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_173799987727012025.png',
    user_id: 47,
  },
  {
    avatarurl:
      'https://efsolit.in/doemakersinc/public/appImage/171938573826062024.jpg',
    comment: '0',
    like_or_not: 0,
    likes: '0',
    name: 'Mark Ruffalo',
    postId: 16,
    posttext: null,
    posttime: '8 months ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_173233395723112024.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_173233395723112024.png',
    user_id: 19,
  },
  {
    avatarurl:
      'https://efsolit.in/doemakersinc/public/appImage/171938573826062024.jpg',
    comment: '0',
    like_or_not: 0,
    likes: '2',
    name: 'Mark Ruffalo',
    postId: 15,
    posttext: null,
    posttime: '8 months ago',
    share: '0',
    thumbnail:
      'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_173233393823112024.png',
    type: 'image',
    url: 'https://kreativonetwork.com/appApi/public/app_file/kreativeprimat_image_173233393823112024.png',
    user_id: 19,
  },
];

const FriendPosts = ({navigation}) => {
  const [showRender, setShowRender] = useState(false);
  const [mute, setMute] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0); // Track tapped index
  const flatListRef = useRef(null);

  useEffect(() => {
    if (showRender && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current.scrollToOffset({
          offset: height * currentIndex,
          animated: false, // false to avoid scroll animation
        });
      }, 100); // Delay allows modal + list to mount
    }
  }, [showRender]);

  const renderItem = ({item, index}) => (
    <TouchableOpacity
      style={styles.imageWrapper}
      onPress={() => {
        setCurrentIndex(index);
        setShowRender(true);
      }}>
      <Image source={{uri: item.url}} style={styles.image} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />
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
                  <FeedItemViewer data={item} mute={mute} setMute={setMute} />
                )}
              </IndexProvider>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

export default FriendPosts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: responsiveHeight(2),
  },
  imageWrapper: {
    width: responsiveWidth(33.3),
    aspectRatio: 1,
    borderWidth: 0.5,
    borderColor: '#fff',
  },
  image: {
    width: '100%',
    height: '100%',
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
