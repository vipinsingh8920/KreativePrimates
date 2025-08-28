

import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveWidth,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import Ionic from 'react-native-vector-icons/Ionicons';
import COLORS from '../../component/Colors';
import ImagePost from './ImagePost';
import VideoPost from './VideoPost';

const BottomTabView = ({userId,user}) => {
  const [selectedTab, setSelectedTab] = useState<'ImagePost' | 'VideoPost'>(
    'ImagePost',
  );

  return (
    <View style={{flex: 1}}>
      {/* Custom Tab Bar */}
      <View style={styles.tabBarContainer}>
        <TouchableOpacity
          style={[
            styles.tabItem,
            selectedTab === 'ImagePost' && styles.activeTabItem,
          ]}
          onPress={() => setSelectedTab('ImagePost')}>
          <Ionic
            name="images"
            size={22}
            color={selectedTab === 'ImagePost' ? '#4f555f' : COLORS.gray}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            selectedTab === 'VideoPost' && styles.activeTabItem,
          ]}
          onPress={() => setSelectedTab('VideoPost')}>
          <Ionic
            name={
              selectedTab === 'VideoPost'
                ? 'play-circle'
                : 'play-circle-outline'
            }
            size={22}
            color={selectedTab === 'VideoPost' ? '#4f555f' : COLORS.gray}
          />
        </TouchableOpacity>
      </View>

      <View style={{flex: 1}}>
        {selectedTab === 'ImagePost' ? (
          <ImagePost userId={userId} user={user}/>
        ) : (
          <VideoPost userId={userId} user={user}/>
        )}
      </View>
    </View>
  );
};

export default BottomTabView;

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    width: responsiveWidth(100),
    justifyContent: 'space-around',
    backgroundColor: COLORS.lightGray,
    paddingVertical: responsiveHeight(1),
  },
  tabItem: {
    padding: responsiveHeight(0.8),
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabItem: {
    borderBottomColor: COLORS.gray,
  },
});
