import React, {FC, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import COLORS from '../../component/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
interface ProfileBodyProps{
    name:string,
    accountName:string,
    profileImage:string,
    post:string|number,
    followers:string|number,
}
export const ProfileBody:FC<ProfileBodyProps> = ({
  name,
  accountName,
  profileImage,
  post,
  followers,
}) => {

    const navigation = useNavigation();

  return (
    <View>
   
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity
          onPress={()=>navigation.goBack()}
            style={{
              justifyContent:'center',  
              flexDirection: 'row',
              alignItems: 'center',
            }}>
               <AntDesign name="arrowleft"
                      size={responsiveFontSize(4)}
                      color={COLORS.black} 
                      />
            <Text
              style={{
                fontSize: responsiveFontSize(2.4),
                marginLeft:7,
                color:COLORS.dark,
                fontWeight: 'bold',
              }}>
              {accountName}
            </Text>
           
          </TouchableOpacity>
          <TouchableOpacity  onPress={()=>navigation.navigate('NotificationScreen')} style={{alignItems: 'center'}}>
            <Feather
              name="bell"
              style={{
                fontSize: 25,
                color: 'black',
                paddingHorizontal: 15,
              }}
            />
          
          </TouchableOpacity>
        </View>
     
      <View
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-around',
          paddingVertical: 20,
        }}>
        <View
          style={{
            alignItems: 'center',
          }}>
           <TouchableOpacity onPress={() =>  navigation.navigate('EditProfileScreen')}>
          <Image
            source={{uri:profileImage}}
            style={{
              resizeMode: 'cover',
              width: 100,
              height: 100,
              borderRadius: 100,
            }}
          />
            <View style={{width:30,height:30,
              backgroundColor:COLORS.green,
              borderRadius:20,
              position:'absolute',
              right:0,
              bottom:0,
              justifyContent:'center',
              alignItems:'center'
              }}>
              <Feather
                    color="#fff"
                    name="edit-3"
                    size={responsiveFontSize(2.7)} />
            </View>
          </TouchableOpacity> 
          <Text
            style={{
              paddingVertical: 5,
              color:COLORS.dark,
              fontWeight: 'bold',
            }}>
            {name}
          </Text>
        </View>
        <View style={{width:'26%',flexDirection:'row',justifyContent:'space-between'}}>
        <View style={{alignItems: 'center'}}>
          <Text style={{fontWeight: 'bold', color:COLORS.dark, fontSize: 18}}>{post}</Text>
          <Text style={{ color:COLORS.dark,fontWeight:'600'}}>Posts</Text>
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={{fontWeight: 'bold', color:COLORS.dark, fontSize: 18}}>{followers}</Text>
          <Text style={{ color:COLORS.dark,fontWeight:'600'}}>Friend</Text>
        </View>
        </View>
       
      </View>
    </View>
  );
};

export const ProfileButtons = () => {
  const navigation = useNavigation();
  return (
    <>
   
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            paddingVertical: 5,
          }}>
          <TouchableOpacity
            onPress={() =>  navigation.navigate('EditProfileScreen')}
            style={{
              width: '100%',
            }}>
            <View
              style={{
                width: '100%',
                height: 35,
                borderRadius: 5,
                borderColor: '#DEDEDE',
                borderWidth: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 14,
                  letterSpacing: 1,
                  opacity: 0.8,
                  color:COLORS.dark,
                }}>
                Edit Profile
              </Text>
            </View>
          </TouchableOpacity>
        </View>
     
    </>
  );
};