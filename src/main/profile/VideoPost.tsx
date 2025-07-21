import { StyleSheet,ActivityIndicator,FlatList,View,TouchableOpacity, ImageBackground } from 'react-native'
import React,{useState,useEffect,memo, useCallback} from 'react'
import { responsiveWidth,responsiveHeight, responsiveFontSize } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign'

import { getData } from '../../lib/axios';

import COLORS from '../../component/Colors';

let loaderMore=true
const VideoPost = () => {

   const navigation = useNavigation()


    //pagination
    const [data, setData]=useState<any>([]);
    const [skip, setSkip]=useState(1);
    const [showLoader,setShowLoader]= useState(false);
    const listFooterComponent = useCallback(()=>{
      return(
          <ActivityIndicator  size='large' />
      )
    },[])
    //pagination


    const fetchVideo = async()=>{
        let query = `?page=${skip}`;
        try{
        const image_result = await getData(`all-post-video${query}`);
        console.log(image_result);
        if(image_result.data.length==0){
          setShowLoader(false)
          loaderMore = false;
        } 
        if(image_result.data.length!=0){
        setData([...data, ...image_result.data])
        setSkip(skip+1);
        setShowLoader(false);
        }
        }catch(error){
          console.log(error); 
        }
      } 
    
    useEffect(()=>{
      fetchVideo()
    },[])
    
    const onEndReached=()=>{
      if(loaderMore){
        fetchVideo()
       setShowLoader(true);
    }
    }


    const VideoRender=({item,index})=>{
        return(
        <View key={`post${index}`} style={{margin:2}}>
    
          <View
          style={{
            width: responsiveWidth(32),
            height: responsiveHeight(18),
          }}>
        <ImageBackground source={{uri:`${item.thumbnail}`}} >
          <View style={{
        width: responsiveWidth(32),
        height: responsiveHeight(18),
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:COLORS.transprant
         }} >
          <AntDesign name="playcircleo" color={COLORS.white} size={responsiveFontSize(5)} />
          </View>
         </ImageBackground>
          </View>
        </View>);
      }
    
    
        return (
            <>
          <FlatList
            data={data}
            renderItem={VideoRender}
            numColumns={3}
            onEndReached={onEndReached}
            ListFooterComponent={showLoader&&listFooterComponent}
         />
          </>
          );
}

export default memo(VideoPost)

const styles = StyleSheet.create({})