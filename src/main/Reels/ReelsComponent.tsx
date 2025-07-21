import React, {useState,useCallback,useEffect} from 'react';
import {SwiperFlatList} from 'react-native-swiper-flatlist';
import SingleReel from './SingleReel';
import { getData } from '../../lib/axios';
import { ActivityIndicator } from 'react-native';
import Loader from '../../component/Loader';

let loaderMore=true
const ReelsComponent = () => {
  const [isloading,setIsLoading]=useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mute, setMute] = useState(false);
  
  const handleChangeIndexValue = ({index}:any) => {
    setCurrentIndex(index);
  };


    //pagination
    const [data, setData]=useState<any>([]);
    const [skip, setSkip]=useState(1);
    const [showLoader,setShowLoader]= useState<boolean>(false);
    const listFooterComponent = useCallback(()=>{
      return(
          <ActivityIndicator  size='large' />
      )
    },[])
    const fetchReels = async()=>{
      console.log('run reels');
        setIsLoading(true)
        let query = `?page=${skip}`;
        try{
        const image_result = await getData(`reels${query}`);
        if(image_result.data.length==0){
          setShowLoader(false)
          loaderMore = false;
        }
        if(image_result.data.length!=0){
        setData([...data, ...image_result.data])
        setSkip(skip+1);
        setShowLoader(false);
        }
        setIsLoading(false)
        }catch(error){
          setIsLoading(false)
          console.log(error); 
        }
      } 
    
    useEffect(()=>{
     fetchReels()
    },[])
    
    const onEndReached=()=>{
      if(loaderMore){
        fetchReels()
       setShowLoader(true);
    }
    }
    //pagination
    const keyExtractor = useCallback((item:any,index:number)=>{
      return item.id
    },[])

  return (
    <>
    <SwiperFlatList
      vertical={true}
      onChangeIndex={handleChangeIndexValue}
      data={data}
      onEndReached={onEndReached}
      renderItem={({item, index}) => (
        <SingleReel item={item} commentLikeOrNot={item?.like_or_not===item.postId?true:false} index={index} currentIndex={currentIndex} setMute={setMute} mute={mute} />
      )}
      listFooterComponent={showLoader&&listFooterComponent}
      keyExtractor={keyExtractor}
    />
    <Loader visible={isloading} />
   </>  
  );
};

export default ReelsComponent;