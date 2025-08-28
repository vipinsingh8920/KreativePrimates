import React from 'react';
import {View} from 'react-native';
import {Skeleton} from '@rneui/themed';
import COLORS from '../../../component/Colors';

export default function JobCardSkeleton() {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 6,
        elevation: 3,
      }}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Skeleton
          animation="pulse"
          circle
          width={50}
          height={50}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
        <View style={{marginLeft: 12, flex: 1}}>
          <Skeleton
            width="60%"
            height={16}
            skeletonStyle={{backgroundColor: COLORS.lightGray}}
          />
          <Skeleton
            width="40%"
            height={14}
            style={{marginTop: 6}}
            skeletonStyle={{backgroundColor: COLORS.lightGray}}
          />
        </View>
      </View>

      <Skeleton
        width="90%"
        height={14}
        style={{marginTop: 12}}
        skeletonStyle={{backgroundColor: COLORS.lightGray}}
      />
      <Skeleton
        width="80%"
        height={14}
        style={{marginTop: 8}}
        skeletonStyle={{backgroundColor: COLORS.lightGray}}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 12,
        }}>
        <Skeleton
          width="40%"
          height={12}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
        <Skeleton
          width="30%"
          height={12}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
      </View>

      <Skeleton
        width="60%"
        height={12}
        style={{marginTop: 8}}
        skeletonStyle={{backgroundColor: COLORS.lightGray}}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 12,
        }}>
        <Skeleton
          width="40%"
          height={12}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
        <Skeleton
          width="30%"
          height={12}
          skeletonStyle={{backgroundColor: COLORS.lightGray}}
        />
      </View>

      <Skeleton
        width="100%"
        height={40}
        style={{marginTop: 16, borderRadius: 8}}
        skeletonStyle={{backgroundColor: COLORS.lightGray}}
      />
    </View>
  );
}
