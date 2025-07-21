import { TouchableOpacity,Image,Text, View } from 'react-native'
import React,{FC, useState} from 'react'
import COLORS from './Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';

interface NotificationComponentProps{
    item:any,
    index:number,
}

export const NotificationComponent:FC<NotificationComponentProps> = ({item,index}) => {
    const [follow, setFollow] = useState<boolean>(false);
  const [close, setClose] = useState<boolean>(false);

   
    return(
      <View key={index}>
      {close ? null : (
          <View
            style={{
              paddingVertical: 10,
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'space-between',
            }}>
            <View>
              <TouchableOpacity
                
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  maxWidth: '64%',
                }}>
                <Image
                  source={item.profileImage}
                  style={{
                    width: 45,
                    height: 45,
                    borderRadius: 100,
                    marginRight: 10,
                  }}
                />
                <View style={{width: '100%'}}>
                  <Text style={{fontSize: 14,color:COLORS.black, fontWeight: 'bold'}}>
                    {item.name}
                  </Text>
                  <Text style={{fontSize: 12,color:COLORS.black, opacity: 0.5}}>
                    {item.accountName}
                  </Text>
                  <Text style={{fontSize: 12,color:COLORS.black, opacity: 0.5}}>
                    Sugggested for you
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              {follow ? (
                <TouchableOpacity
                  onPress={() => setFollow(!follow)}
                  style={{
                    width: follow ? 90 : 68,
                  }}>
                  <View
                    style={{
                      width: '100%',
                      height: 30,
                      borderRadius: 5,
                      backgroundColor: '#3493D9',
                      borderWidth: follow ? 1 : 0,
                      borderColor: '#DEDEDE',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Text style={{color: follow ? 'black' : 'white'}}>
                      {follow ? 'following' : 'follow'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity
                    onPress={() => setFollow(!follow)}
                    style={{
                      width: follow ? 90 : 68,
                    }}>
                    <View
                      style={{
                        width: '100%',
                        height: 30,
                        borderRadius: 5,
                        backgroundColor: '#3493D9',
                        borderWidth: follow ? 1 : 0,
                        borderColor: '#DEDEDE',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{color:  'white'}}>
                        {follow ? 'following' : 'follow'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setClose(true)}
                    style={{paddingHorizontal: 10}}>
                    <AntDesign
                      name="close"
                      style={{fontSize: 14, color: 'black', opacity: 0.8}}
                    />
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        )}
      </View>
    )
  }




