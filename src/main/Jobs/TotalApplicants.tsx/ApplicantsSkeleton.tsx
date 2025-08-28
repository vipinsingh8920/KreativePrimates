import {StyleSheet, View, FlatList} from 'react-native';
import React from 'react';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Skeleton} from '@rneui/themed';
import COLORS from '../../../component/Colors';

const ApplicantsSkeleton = () => {
  const dummyArray = Array(5).fill(0);

  const renderSkeletonItem = () => (
    <View style={styles.card}>
      <Skeleton
        circle
        width={responsiveWidth(14)}
        height={responsiveWidth(14)}
        skeletonStyle={{backgroundColor: COLORS.lightGray}}
      />

      <View style={{flex: 1, marginLeft: responsiveWidth(3)}}>
        <Skeleton
          width={responsiveWidth(30)}
          height={responsiveHeight(2.2)}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
          style={{marginBottom: 6}}
        />
        <Skeleton
          width={responsiveWidth(40)}
          height={responsiveHeight(1.8)}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
          style={{marginBottom: 6}}
        />
        <Skeleton
          width={responsiveWidth(50)}
          height={responsiveHeight(2)}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
      </View>

      <Skeleton
        width={responsiveWidth(20)}
        height={responsiveHeight(3)}
        skeletonStyle={{backgroundColor: COLORS.lightGray}}
        style={{borderRadius: 20}}
      />
    </View>
  );

  return (
    <FlatList
      data={dummyArray}
      keyExtractor={(_, i) => i.toString()}
      renderItem={renderSkeletonItem}
      contentContainerStyle={{padding: responsiveWidth(4)}}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default ApplicantsSkeleton;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: responsiveWidth(3.5),
    marginBottom: responsiveHeight(1.5),
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
    alignItems: 'center',
  },
});
