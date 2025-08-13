import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import COLORS from '../../component/Colors';
import Header from '../../component/Header';
import FriendPosts from './FriendPosts';
import FrindVideos from './FrindVideos';
import {useRoute} from '@react-navigation/native';

const FriendProfile = ({navigation}) => {
  const [activeTab, setActiveTab] = useState('Posts');
  const route = useRoute();
  const {item} = route.params;

  return (
    <View style={styles.container}>
      <Header name={item?.name} search={true} />
      <View style={styles.header}>
        <Image
          source={{
            uri: item?.photo ? item?.photo : 'https://i.pravatar.cc/150',
          }}
          style={styles.avatar}
        />
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>100</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>5.2K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>300</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.username}>{item?.name}</Text>
        <Text style={styles.bio}>Loves travel 🌍 | Coffee addict ☕</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Posts' && styles.activeTab]}
          onPress={() => setActiveTab('Posts')}>
          <Text style={styles.tabText}>Posts</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Videos' && styles.activeTab]}
          onPress={() => setActiveTab('Videos')}>
          <Text style={styles.tabText}>Videos</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'Posts' ? (
        <FriendPosts navigation={navigation} />
      ) : (
        <FrindVideos />
      )}
    </View>
  );
};

export default FriendProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    padding: responsiveWidth(4),
    alignItems: 'center',
    marginTop: responsiveHeight(2),
  },
  avatar: {
    width: responsiveWidth(24),
    height: responsiveWidth(24),
    borderRadius: responsiveWidth(12),
    marginRight: responsiveWidth(5),
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flex: 1,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: COLORS.darkGray,
  },
  statLabel: {
    fontSize: responsiveFontSize(1.5),
    color: '#555',
  },
  userInfo: {
    paddingHorizontal: responsiveWidth(4),
  },
  username: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: COLORS.dark,
  },
  bio: {
    marginTop: responsiveHeight(0.5),
    color: COLORS.dark,
    fontSize: responsiveFontSize(1.8),
  },
  tabs: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
    marginTop: responsiveHeight(1),
  },
  tab: {
    flex: 1,
    paddingVertical: responsiveHeight(1.5),
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#000',
  },
  tabText: {
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
    color: COLORS.dark,
  },
  grid: {
    paddingBottom: responsiveHeight(2),
  },
  gridImage: {
    width: responsiveWidth(33.3),
    height: responsiveWidth(33.3),
  },
});
