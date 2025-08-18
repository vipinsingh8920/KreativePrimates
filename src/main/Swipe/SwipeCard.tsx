// import {View, Text, Image, Dimensions, Animated} from 'react-native';
// import React, {useCallback, useRef} from 'react';
// import LinearGradient from 'react-native-linear-gradient';
// import SwipeChoice from './SwipeChoice';
// import COLORS from '../../component/Colors';
// import { responsiveFontSize } from 'react-native-responsive-dimensions';
// const {height, width} = Dimensions.get('window');

// type SwipeCardProps={
//     item:any,
//     isFirst:any,
//     swipe:any,
//     swipeUserData:(e:any)=>void
//     swipeDirection:(e:any)=>void
//     rest:any
// }

// const SwipeCard = ({item, isFirst, swipe,swipeUserData,swipeDirection, ...rest}:SwipeCardProps) => {

//   const rotate = swipe.x.interpolate({
//     inputRange: [-100, 0, 100],
//     outputRange: ['-8deg', '0deg', '8deg'],
//   });
//   const likeOpacity = swipe.x.interpolate({
//     inputRange: [10, 100],
//     outputRange: [0, 1],
//     extrapolate: 'clamp',
//   });
//   const nopeOpacity = swipe.x.interpolate({
//     inputRange: [-100, -10],
//     outputRange: [1, 0],
//     extrapolate: 'clamp',
//   });
//   const swipeSelection = useCallback(() => {
//     return (
//       <>
//         <Animated.View
//           style={{
//             position: 'absolute',
//             top: 60,
//             right: 20,
//             opacity: nopeOpacity,
//             transform: [{rotate: '30deg'}],
//           }}>
//           <SwipeChoice type={'Nope'} />
//         </Animated.View>
//         <Animated.View
//           style={{
//             position: 'absolute',
//             top: 60,
//             left: 20,
//             opacity: likeOpacity,
//             transform: [{rotate: '-30deg'}],
//           }}>
//           <SwipeChoice type={'Like'} />
//         </Animated.View>
//       </>
//     );
//   }, []);

//   return (
//     <Animated.View
//     key={item.id}
//       style={[
//         {
//           width: width - 35,
//           height: height - 225,
//           alignSelf: 'center',
//           position: 'absolute',
//           top: 120,
//           borderRadius: 7,
//         },
//         isFirst && {
//           transform: [...swipe.getTranslateTransform(), {rotate: rotate}],
//         },
//       ]}
//       {...rest}>
//         {item.profile_img==null?'':
//       <Image
//         source={{uri:item.profile_img}}
//         style={{width: '100%', height: '100%', borderRadius: 10}}
//       />}
//       <LinearGradient
//         colors={['transparent', 'rgba(0,0,0,0.7)']}
//         style={{
//           width: '100%',
//           height: '100%',
//           borderRadius: 10,
//           position: 'absolute',
//         }}>
//         <View style={{position: 'absolute',
//             bottom: 20,left: 20}}>
//                         <Text
//                         style={{
//                             color: COLORS.white,
//                             fontSize: responsiveFontSize(3.5),
//                         }}>{item.showTitle}
//                         </Text>
//                         <Text
//                         style={{
//                             color:  COLORS.white,
//                             fontSize: responsiveFontSize(3),
//                         }}>{item.showDepartment}
//                         </Text>
//                         <Text
//                         style={{
//                             color:  COLORS.white,
//                             fontSize: responsiveFontSize(3),
//                         }}>{`@${item.userName}`}

//                         </Text>
//         </View>

//       </LinearGradient>
//       {isFirst && swipeUserData(item)}
//       {isFirst && swipeSelection()}
//     </Animated.View>
//   );
// };

// export default  SwipeCard;

import {View, Text, Image, Dimensions, Animated} from 'react-native';
import React, {useCallback} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import SwipeChoice from './SwipeChoice';
import COLORS from '../../component/Colors';
import {responsiveFontSize} from 'react-native-responsive-dimensions';

const {height, width} = Dimensions.get('window');

type SwipeCardProps = {
  item: any;
  isFirst: any;
  swipe: any;
  swipeUserData: (e: any) => void;
  swipeDirection: (e: any) => void;
  rest: any;
};

const SwipeCard = ({
  item,
  isFirst,
  swipe,
  swipeUserData,
  swipeDirection,
  ...rest
}: SwipeCardProps) => {
  const rotate = swipe.y.interpolate({
    inputRange: [-100, 0, 100],
    outputRange: ['8deg', '0deg', '-8deg'],
  });

  const likeOpacity = swipe.y.interpolate({
    inputRange: [10, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = swipe.y.interpolate({
    inputRange: [-100, -10],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const swipeSelection = useCallback(() => {
    return (
      <>
        <Animated.View
          style={{
            position: 'absolute',
            top: 40,
            left: width / 2 - 50,
            opacity: nopeOpacity,
            transform: [{rotate: '0deg'}],
          }}>
          <SwipeChoice type={'Reject'} />
        </Animated.View>

        <Animated.View
          style={{
            position: 'absolute',
            bottom: 40,
            left: width / 2 - 50,
            opacity: likeOpacity,
            transform: [{rotate: '0deg'}],
          }}>
          <SwipeChoice type={'Accept'} />
        </Animated.View> 
      </>
    );
  }, []);

  return (
    <Animated.View
      key={item.id}
      style={[
        {
          width: width - 35,
          height: height - 225,
          alignSelf: 'center',
          position: 'absolute',
          top: 120,
          borderRadius: 7,
        },
        isFirst && {
          transform: [...swipe.getTranslateTransform(), {rotate}],
        },
      ]}
      {...rest}>
      {item?.profile_img ? (
        <Image
          source={{uri: item?.profile_img}}
          style={{width: '100%', height: '100%', borderRadius: 10}}
        />
      ) : null}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 10,
          position: 'absolute',
        }}>
        <View style={{position: 'absolute', bottom: 20, left: 20}}>
          <Text
            style={{
              color: COLORS.white,
              fontSize: responsiveFontSize(3.5),
            }}>
            {item?.showTitle}
          </Text>

          <Text
            style={{
              color: COLORS.white,
              fontSize: responsiveFontSize(3),
            }}>
            {item?.showDepartment}
          </Text>

          <Text
            style={{
              color: COLORS.white,
              fontSize: responsiveFontSize(3),
            }}>{`@${item?.userName}`}</Text>
        </View>
      </LinearGradient>
      {isFirst && swipeUserData(item)}
      {isFirst && swipeSelection()}
    </Animated.View>
  );
};

export default SwipeCard;
