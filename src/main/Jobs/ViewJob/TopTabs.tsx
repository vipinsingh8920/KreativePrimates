import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import COLORS from '../../../component/Colors';
import LinearGradient from 'react-native-linear-gradient';

const TopTabs = () => {
  const data = [
    {id: 1, title: 'Actor'},
    {id: 2, title: 'Producer'},
    {id: 3, title: 'MakeUp Artist'},
    {id: 4, title: 'Film Maker'},
    {id: 5, title: 'CameraMan'},
    {id: 6, title: 'SetUp Manager'},
  ];

  const [selectedId, setSelectedId] = useState(1);

  const renderItem = ({item}) => {
    const isSelected = selectedId === item.id;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelectedId(item.id)}
        style={styles.touchWrapper}>
        <View
          style={[styles.tabWrapper, isSelected && styles.activeTabWrapper]}>
          <LinearGradient
            colors={isSelected ? COLORS.homeGradient : ['#fff', '#fff']}
            style={StyleSheet.absoluteFillObject}
          />
          <Text style={[styles.tabText, isSelected && styles.activeTabText]}>
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(2),
  },
  listContainer: {
    paddingHorizontal: responsiveWidth(2),
  },
  tabButton: {
    paddingVertical:
      Platform.OS === 'ios' ? responsiveHeight(1.6) : responsiveHeight(1.2),
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: COLORS.white,
    borderRadius: responsiveHeight(3),
    marginRight: responsiveWidth(2),
    elevation: 2,
    marginBottom: 2,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 3,

    // Ensure text isn't clipped
    alignItems: 'center',
    justifyContent: 'center',
    overflow: Platform.OS === 'ios' ? 'visible' : 'hidden',
  },

  tabText: {
    fontSize: responsiveFontSize(1.8),
    color: '#555',
    fontWeight: '500',
  },
  activeTab: {
    backgroundColor: '#4CAF50',
    elevation: 4,
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600',
  },
  tabWrapper: {
    paddingVertical: responsiveHeight(1.2),
    paddingHorizontal: responsiveWidth(4),
    borderRadius: responsiveHeight(3),
    marginRight: responsiveWidth(2),
    marginBottom: 2,

    // ✅ Works for Android
    elevation: 2,

    // ✅ Works for iOS
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 3,

    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden', // keeps gradient inside radius
  },
  activeTabWrapper: {
    elevation: 4,
    shadowOpacity: 0.25,
  },
  tabText: {
    fontSize: responsiveFontSize(1.8),
    color: '#555',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600',
  },
  touchWrapper: {
    borderRadius: responsiveHeight(3),
    overflow: 'visible',
  },
});
