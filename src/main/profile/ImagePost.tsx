import { StyleSheet, ActivityIndicator,FlatList, View, Image, TouchableOpacity, Text } from 'react-native'
import React,{useState,memo,useEffect,useCallback} from 'react'
import {responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { getData } from '../../lib/axios';

let loaderMore=true
const ImagePost = () => {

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

const fetchImage = async()=>{
  let query = `?page=${skip}`;
  try{
  const image_result = await getData(`all-post-image${query}`);
  if(image_result.data.length==0)
    {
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
  fetchImage()
},[])

const onEndReached=()=>{
  if(loaderMore){
    fetchImage()
   setShowLoader(true);
}
}


  const imagesRender=useCallback(({item,index})=>{
    console.log(item,index)
    return(
        <View key={`${index}`} style={{margin:2}}>
          <View  
            style={{ 
                width: responsiveWidth(32),
                height: responsiveHeight(18),
            }}>
            <Image source={{uri:`${item.image}`}}  style={{
                width: responsiveWidth(32),
                height: responsiveHeight(18)
            }} />
          </View>
         </View>);
  },[])
 
  return (
      <FlatList
      data={data}
      renderItem={imagesRender}
      numColumns={3}
      onEndReached={onEndReached}
      ListFooterComponent={showLoader&&listFooterComponent}
      // keyExtractor={item => item.id}
    />
  )
}

export default memo(ImagePost)

const styles = StyleSheet.create({})