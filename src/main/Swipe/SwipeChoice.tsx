import {View, Text} from 'react-native';
import React from 'react';

type SwipeChoiceProps = {
  type: string;
};

const SwipeChoice = ({type}: SwipeChoiceProps) => {
  console.log('object',type)
  return (
    <View>
      <Text
        style={{
          color: type == 'Reject' ? '#F6006B' : '#01FF84',
          fontSize: 40,
          borderWidth: 4,
          borderColor: type == 'Reject' ? '#F6006B' : '#01FF84',
          paddingLeft: 10,
          paddingRight: 10,
        }}>
        {type}
      </Text>
    </View>
  );
};

export default SwipeChoice;
