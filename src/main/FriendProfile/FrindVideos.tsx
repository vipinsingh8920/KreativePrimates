import {
  StyleSheet,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Text,
  Modal,
  Dimensions
} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {
  OffsetYProvider,
  IndexProvider,
} from '@n1ru4l/react-in-center-of-screen';
import FeedItemViewer from '../profile/FeedItemViewer';
import COLORS from '../../component/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';

const dummyVideos = Array.from({length: 6}, (_, i) => ({
  id: i.toString(),
  thumbnail: `https://picsum.photos/id/${i + 30}/300`, // mock video thumbnail
}));

const {height} = Dimensions.get('window');


const FriendVideos = () => {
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
      style={styles.videoWrapper}
      onPress={() => {
        setCurrentIndex(index), setShowRender(true);
      }}>
      <Image source={{uri: item.thumbnail}} style={styles.thumbnail} />
      {/* Play icon overlay (optional) */}
      <View style={styles.playIconOverlay}>
        <Text style={styles.playIcon}>▶</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={dummyVideos}
        renderItem={renderItem}
        //  renderItem={({item, index}) => (
        //               <IndexProvider index={index}>
        //                 {() => (
        //                   <FeedItemViewer data={item} mute={mute} setMute={setMute} />
        //                 )}
        //               </IndexProvider>
        //             )}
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
            data={dummyVideos}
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

export default FriendVideos;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: responsiveHeight(2),
  },
  videoWrapper: {
    width: responsiveWidth(33.3),
    aspectRatio: 1,
    position: 'relative',
    borderWidth: 0.5,
    borderColor: '#fff',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playIconOverlay: {
    position: 'absolute',
    top: '40%',
    left: '40%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 4,
    borderRadius: 20,
  },
  playIcon: {
    color: '#fff',
    fontSize: responsiveHeight(2.5),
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
