import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {Skeleton} from '@rneui/themed';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import COLORS from '../../component/Colors';

const PostsSkeleton = () => {
  const fakeData = Array.from({length: 9});
  const ImageSkeleton = () => {
    return (
      <View style={{margin: 2}}>
        <Skeleton
          animation="pulse"
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
      </View>
    );
  };

  return (
    <>
      <FlatList
        data={fakeData}
        renderItem={ImageSkeleton}
        numColumns={3}
        key={'skeleton'}
      />
    </>
  );
};

export default PostsSkeleton;

const styles = StyleSheet.create({});
