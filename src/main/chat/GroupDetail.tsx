import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useCallback, useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import COLORS from '../../component/Colors';
import AntDesign from "react-native-vector-icons/AntDesign"
import { useNavigation } from '@react-navigation/native';
import { greytext, title } from '../../component/homepage/Fonts';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Ionicons';
import SearchBox from '../search/SearchBox';
import { postData } from '../../lib/axios';
import Loader from '../../component/Loader';
import Feather from "react-native-vector-icons/Feather"
import { useAppSelector } from '../../redux/hooks';
type GroupDetailProps ={
    route:any,
  }  
const GroupDetail:FC<GroupDetailProps> = ({route}) => {
    const param = route.params.data; 
  const navigation = useNavigation()
  const[isloading,setIsLoading]=useState<boolean>(false);
  const[openSearchBox,setOpenSearchBox]=useState<boolean>(false);
  const [search, setSearch] = useState(''); 
  const [groupMember, setGroupMember] = useState([]); 
  const [filteredDataSource, setFilteredDataSource] = useState([]);

  const {userData} = useAppSelector(state=>state.user)
  const [groupUSerId, setGroupUserId] = useState(param.user_id);

   const fetchGroupMember=async()=>{
      setIsLoading(true);
      const results = await postData("group-member",{memberid:groupUSerId});
      setIsLoading(false);
      setGroupMember(results.data);
      setFilteredDataSource(results.data)
      console.log(results)
   }
   useEffect(()=>{
    fetchGroupMember()
   },[])
    const GroupHeader=()=>{
        return(<>
          <LinearGradient   colors={COLORS.homeGradient} style={styles.headerMain}>
          <View style={{flexDirection: 'row',alignItems:'center', justifyContent: 'space-between'}}>
            <View style={{flexDirection:"row",alignItems:'center'}}>
                <TouchableOpacity onPress={()=>navigation.goBack()} style={{flexDirection:'row'}}>
                <AntDesign name={"arrowleft"}
                            size={30}
                            color={COLORS.black} 
                            />
                </TouchableOpacity>
                <View style={styles.profileOptions}>
                        <TouchableOpacity  style={styles.profile}>
                            <Image style={styles.image}
                            source={{uri:param.profile}}
                            />
                            <View style={styles.usernameAndStatus}>
                            <Text style={styles.username}>{param.name}</Text>
                            </View>
                        </TouchableOpacity>
                </View>
             </View>
            <View style={{flexDirection:'row'}}>
         
    
            <TouchableOpacity onPress={()=>setOpenSearchBox(!openSearchBox)} style={{flexDirection:'row',marginTop: 20,alignItems:'center'}}>
              {openSearchBox?
               <Icon name="close" size={responsiveFontSize(3.5)} color={COLORS.black} />
               : <Icon name="search" size={responsiveFontSize(3.5)} color={COLORS.black} />}
            </TouchableOpacity>
            </View>
          </View>
         
        </LinearGradient>
        <View style={styles.headerSec} />
        </> 
       )
      } 
     
      const searchFilterFunction = (text) => {
        if (search) {
          // Inserted text is not blank
          // Filter the masterDataSource and update FilteredDataSource
          const newData = groupMember.filter(
            function (item) {
              // Applying filter for the inserted text in search bar
              const itemData = item.name
                  ? item.name.toUpperCase()
                  : ''.toUpperCase();
              const textData = text.toUpperCase();
              return itemData.indexOf(textData) > -1;
            }
          );
          setFilteredDataSource(newData);
          setSearch(text);
        } else {
          // Inserted text is blank
          // Update FilteredDataSource with masterDataSource
          setFilteredDataSource(groupMember);
          setSearch(text);
        }
      };

      const separator=useCallback((e:any)=>{
    
        return(
        <View style={{marginHorizontal:31,paddingVertical:7}}>
          <View style={{borderBottomWidth:1,borderBottomColor:COLORS.bag10Bg,width:"100%"}} />
        </View>)
        
      },[]) 
      
      const userDelete=async(group_user:any,user_id:any)=>{
        try {
          const userRemove = JSON.parse(group_user).filter(user => user !== user_id);
          setGroupUserId(userRemove)
          const results = await postData("remove-member",{user_id:userRemove,conversion_id:param.conversion_id})
          console.log(results)
         setGroupMember(results.data);
         setFilteredDataSource(results.data)
        } catch (error) {
          console.log(error);
        }
      } 
       
      const RemoveUser=(group_user:any,user_id:any)=>{
        Alert.alert(
          'Remove user',
          'Are you sureAre you sure ? do you want to remove this user?',
          [
            {
              text: "No",
              onPress: () => console.log("No, continue editing")
            },
            {
              text: "Yes",
              onPress: () => userDelete(group_user,user_id),
              style: "cancel"
            }
          ],
          { cancelable: false }
        )

      }
  return (
    <View style={{flex:1,backgroundColor:COLORS.white}}>
        <GroupHeader/>
        {openSearchBox&&
           <View style={{padding:10}}>
           <SearchBox search={search} setSearch={searchFilterFunction} />
           </View>}
          <View style={{paddingVertical:10}}>
          <Text style={{fontWeight:'500',fontSize:responsiveFontSize(2),color:COLORS.bag10Bg,marginHorizontal:25}}>
           {JSON.parse(param.user_id).length} {JSON.parse(param.user_id).length==1?'Member':'Members'}
          </Text>
          </View>
           <FlatList
            data={filteredDataSource}
            ItemSeparatorComponent={(e) => separator(e)}
            contentContainerStyle={{paddingBottom: 250, marginTop: 10}}
            scrollEnabled={false}
            renderItem={({item}) => (
              <>
                <TouchableOpacity key={item.id}  style={styles.chatItem}>
                  <Image
                    source={{uri: item.user_detail.profile_img}}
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
                      <Text style={greytext}>@{item.user_detail.userName}</Text>
                    </View>
                    <View style={{flexDirection:'column',justifyContent:'center'}}>
                       {param.adminId==userData.user.id&&
                        <TouchableOpacity onPress={()=>RemoveUser(param.user_id,item.id)} style={{marginRight:10}}>
                          <AntDesign name="closecircle" size={responsiveFontSize(3)} color={COLORS.black} />
                        </TouchableOpacity>}

                        <View style={{justifyContent:'center'}}>
                          <Text
                            style={{
                              color:COLORS.black,
                              fontSize:responsiveFontSize(2),
                              fontWeight:'500'
                            }}>
                            {param.adminId==item.id?"Admin":""}
                          </Text>
                        </View>

                    </View>

                   
                  </View>
                </TouchableOpacity>
              </>
            )}
            ListHeaderComponent={<><TouchableOpacity   style={styles.chatItem}>
            <Image
              source={{uri: userData.user.user_detail.profile_img}}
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
                    {color: COLORS.black, fontWeight: 'bold', marginTop: 10},
                  ]}>
                 You
                </Text>
                <Text style={greytext}>@{userData.user.user_detail.userName}</Text>
              </View>
              
               
                     <View style={{justifyContent:'center'}}>
                        <Text
                          style={{
                            color:COLORS.black,
                            fontSize:responsiveFontSize(2),
                            fontWeight:'500'
                          }}>
                            {param.adminId==userData.user.id?"Group Admin":""}
                        </Text>
                        </View>

                      
                    

            </View>
          </TouchableOpacity>
          <View style={{marginHorizontal:31,paddingVertical:7}}>
          <View style={{borderBottomWidth:1,borderBottomColor:COLORS.bag10Bg,width:"100%"}} />
        </View>
          </>
        }
            ListFooterComponent={<TouchableOpacity style={{flexDirection:'row',marginHorizontal:25,marginTop:10}}>
            <Feather name="log-out" size={responsiveFontSize(3)} color={COLORS.red} />
            <Text style={{color:COLORS.red,fontSize:responsiveFontSize(2.1),fontWeight:'500',marginLeft:12}}>Exit group</Text>
          </TouchableOpacity>}
          />

      <Loader visible={isloading} />
    </View>
  )
}

export default GroupDetail

const styles = StyleSheet.create({
    headerMain: {
        borderBottomEndRadius: 20,
        borderBottomStartRadius: 20,
        paddingHorizontal: 10,
        paddingTop: 22,
        paddingBottom: 10,
      },
      headerSec: {
        flexDirection: 'row',
        paddingVertical: 7,
        backgroundColor: COLORS.logoColor2,
        borderBottomEndRadius: 20,
        borderBottomStartRadius: 20,
      },
      profileOptions:{
        alignItems:"center",
        flexDirection:'row',
        justifyContent:'space-between',
        width:"65%",
        paddingHorizontal:10,
    },profile:{
        flexDirection:'row',
        alignItems:'center',
        flex:4,
    },
    image:{
        height:57,
        width:57,
        borderRadius:32.5,
    },usernameAndStatus:{
        flexDirection:'column',
        justifyContent:'center',
        paddingHorizontal:10,
    },
    username:{
        color:COLORS.dark,
        fontSize:18,
        fontWeight:'bold'
    },
    onlineStatus:{
        color:COLORS.dark,
        fontSize:16,
    },
    chatItem: {
        marginHorizontal:14,
        flexDirection: 'row',
      },
})