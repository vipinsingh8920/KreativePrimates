import { StyleSheet,FlatList,Image, Text,TouchableOpacity, View ,ScrollView, ActivityIndicator} from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import Icon from 'react-native-vector-icons/Ionicons';
import { greytext,heading } from '../component/homepage/Fonts';
import Divider from '../component/homepage/Divider';
import COLORS from '../component/Colors';
import firestore from '@react-native-firebase/firestore';
import { useAppSelector } from '../redux/hooks';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import Loader from '../component/Loader';
import moment from 'moment';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../component/RootStackParamList';
import { getData } from '../lib/axios';

interface FriendScreenProps{
  navigation:StackNavigationProp<RootStackParamList,'FriendScreen'>
}
let loaderMore=true
let loaderMore2=true
const FriendScreen = ({navigation}:FriendScreenProps) => {
  const {userData}:any = useAppSelector(state=>state.user)
  const[userDetail]=useState(userData)
  const isFocus = useIsFocused()
  const[allFriend,setAllFriend]=useState<any>([]);
  const[online,setOnline]=useState<any>([]);
  const[isloading,setIsLoading]=useState<boolean>(false);

  //pagination
  const [data, setData]=useState<any>([]);
  const [skip, setSkip]=useState(1);
  const [showLoader,setShowLoader]= useState<boolean>(false);
 
  const fetchFriend = async()=>{
    setIsLoading(true)
      let query = `?page=${skip}`;
      
      try{
      const comment_result = await getData(`all-friend${query}`);
      if(comment_result.data.length==0){
        setShowLoader(false)
        setIsLoading(false)
        loaderMore = false;
      }
      if(comment_result.data.length!=0){
      setData([...data, ...comment_result.data])
      setSkip(skip+1);
      setShowLoader(false);
      setIsLoading(false)
      }
      }catch(error){
        setIsLoading(false)
        console.log(error); 
      }
    } 
  
  useEffect(()=>{
    fetchFriend()
  },[isFocus])
  
  const onEndReached=()=>{
    if(loaderMore){
      fetchFriend()
     setShowLoader(true);
  }
  }
  const ListFooterComponent = useCallback(() => {
    return showLoader&&<ActivityIndicator  size='large' />
   },
   []);
  //pagination

    //pagination
    const [data_online, setData_online]=useState<any>([]);
    const [skip_online, setSkip_online]=useState(1);
    const [showLoader_online,setShowLoader_online]= useState<boolean>(false);
    const fetchFriend_online = async()=>{
        let query_online = `?page=${skip_online}`;
        
        try{
        const comment_result_online = await getData(`all-online-friend${query_online}`);
        if(comment_result_online.data.length==0){
          setShowLoader_online(false)
          setIsLoading(false)
          loaderMore2 = false; 
        }
        if(comment_result_online.data.length!=0){
        setData_online([...data_online, ...comment_result_online.data])
        setSkip_online(skip_online+1);
        setShowLoader_online(false);
        setIsLoading(false)
        }
        }catch(error){
          setIsLoading(false)
          console.log(error); 
        }
      } 
    
    useEffect(()=>{
      fetchFriend_online()
    },[isFocus])
    
    const onEndReached_online=()=>{
      if(loaderMore2){
        fetchFriend_online()
    }
    }
    const ListFooterComponent_onine = useCallback(() => {
      return showLoader_online&&<ActivityIndicator  size='large' />
     },
     []);
    //pagination

  return (
    <View>
      <Header name={"All friends"}/>
      <ScrollView>
        <View style={{paddingHorizontal: 14,marginTop:25}}>
          <View style={styles.row}>
            <ScrollView horizontal>
              <TouchableOpacity>
                <Icon
                  name="camera-outline"
                  size={30}
                  color={'#a5a195'}
                  style={{
                    backgroundColor: '#f5efe3',
                    padding: 22,
                    borderRadius: 50,
                    margin: 5,
                    marginLeft: 10,
                  }}
                />
              </TouchableOpacity>
            
              <FlatList
                data={data_online}
                horizontal
                scrollEnabled={false}
                listFooterComponent={ListFooterComponent_onine}
                onEndReached={onEndReached_online}
                renderItem={({item}) => (
                  <TouchableOpacity onPress={()=>navigation.navigate('ChatScreen',{data: item})}>
                    <Image
                      source={{uri: item.profile}}
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 50,
                        margin: 5,
                        borderColor: 'grey',
                        borderWidth: 2,
                      }}
                     />
                    <View style={{borderRadius:10,
                                  position:'absolute',
                                  bottom:7,
                                  left:64,
                                  width:14,
                                  height:14,
                                  backgroundColor:COLORS.green
                                  }} /> 
                  </TouchableOpacity> 
                )}
              />
              
            </ScrollView>
          </View>
          
          <Text style={heading}>All friend</Text>
          <FlatList
            data={data}
            contentContainerStyle={{paddingBottom: 250, marginTop: 10}}
            scrollEnabled={false}
            listFooterComponent={ListFooterComponent}
            onEndReached={onEndReached}
            renderItem={({item}) => (
              <>
               {item.type=="chat"&&<>
                <TouchableOpacity style={styles.chatItem}>
                  <Image
                    source={{uri: item.profile}}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 50,
                      margin: 5,
                      borderColor: 'grey',
                      borderWidth: 2,
                    }}
                  />
                  <View
                    style={{
                      marginLeft: 10,
                      width: '75%',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <View>
                      <Text
                        style={[
                          greytext,
                          {color: '#000000', fontWeight: 'bold', marginTop: 10},
                        ]}>
                        {item.name}
                      </Text>
                      <Text style={greytext}>{item.lastmsg}</Text>
                    </View>
                    <View>
                      
                     
                        <Text style={[greytext, {marginTop: 10}]}>
                        {moment(item.lastonline).fromNow()}
                        </Text>
                      
                    </View>
                  </View>
                </TouchableOpacity>
                <Divider />
                </>}
              </>
            )}
          />
        </View>
      </ScrollView> 
      <Loader visible={isloading} />
    </View>
  )
}

export default FriendScreen

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'space-between',
  },

  chatItem: {
    flexDirection: 'row',
  },
})
