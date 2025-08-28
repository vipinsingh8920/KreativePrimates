import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Skeleton} from '@rneui/themed';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import COLORS from '../../../component/Colors';

const JobDetailsSkeleton = () => {
  return (
    <>
      <View style={styles.infoCard}>
        <Skeleton width={120} height={20} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="80%" height={16} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="70%" height={16} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="60%" height={16} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="65%" height={16} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="50%" height={16} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="55%" height={16} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>

        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Skeleton width="40%" height={16} style={[styles.skel, {marginTop: 10}]} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
          <Skeleton width="40%" height={16} style={[styles.skel, {marginTop: 10}]} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        </View>
      </View>

      <View style={styles.descCard}>
        <Skeleton width={150} height={20} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="95%" height={14} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="90%" height={14} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="85%" height={14} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
        <Skeleton width="80%" height={14} style={styles.skel} skeletonStyle={{backgroundColor:COLORS.lightGray}}/>
      </View>
    </>
  );
};

export default JobDetailsSkeleton;

const styles = StyleSheet.create({
  infoCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: responsiveWidth(4),
    marginTop: responsiveHeight(2),
    borderRadius: 12,
    padding: responsiveWidth(4),
  },
  descCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: responsiveWidth(4),
    marginTop: responsiveHeight(2),
    borderRadius: 12,
    padding: responsiveWidth(4),
  },
  skel: {
    marginBottom: 8,
    borderRadius: 6,
  },
});
