import { StyleSheet,TouchableOpacity, Text, View,NativeEventEmitter,NativeModules } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Camera,useCameraDevice } from 'react-native-vision-camera'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import COLORS from './Colors'
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import CircularProgress from 'react-native-circular-progress-indicator';
import ImagePicker from 'react-native-image-crop-picker';
 import PhotoEditor from '@baronha/react-native-photo-editor';
import stickers from './stickers.json';
import { isValidVideo, showEditor } from 'react-native-video-trim';
import { useNavigation } from '@react-navigation/native'
// import { createThumbnail } from "react-native-create-thumbnail";

const formatNumber = number => `0${number}`.slice(-2);
const getRemaining = (time) => {
  const mins = Math.floor(time / 60);
  const secs = time - mins * 60;
  return { mins: formatNumber(mins), secs: formatNumber(secs) };
}

const MCamera = ({setOpenCamera,deviceType,resultType}) => {
    const navigation = useNavigation();
    const [cameraType,setCameraType]=useState('front');
    const [flash,setFlash]=useState("off");
    const camera = useRef(null);
    const front =useCameraDevice(cameraType);
    const [dataType,setDataType]=useState('camera');
    const [videoStart,setVideoStart]=useState(false);
    const [remainingSecs, setRemainingSecs] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const { mins, secs } = getRemaining(remainingSecs);
    const [timeStamp] = useState('1000');
 
   

    useEffect(() => {
      
      let interval = null; 
      if (isActive) {
        interval = setInterval(() => {
          setRemainingSecs(remainingSecs => remainingSecs + 1);
        }, 1000);
       if(remainingSecs>=60){
      clearInterval(interval);
     // setIsActive(!isActive);
    }
      } 
       else if (!isActive && remainingSecs !== 0) {
        clearInterval(interval);
      }
      return () => clearInterval(interval);
    }, [isActive, remainingSecs]);

    async function createVideoThumbnail(path){
      try{
    //    const response = await createThumbnail({
    //      url: `file://${path.outputPath}`,
    //      timeStamp: parseInt(timeStamp, 10),
    //    });
      
    //    setOpenCamera(false)
      
    //    navigation.navigate('PostUpload',{
    //     typeUpload:'post',
    //     postResult:`file://${path.outputPath}`,
    //     videoThumbnail:`file://${response.path}`,
    //     postType:'video',
    // })
    alert(response.path);
      }catch(error){
       console.log(error.message)
      }
   }

  //  useEffect(() => {
  //   const eventEmitter = new NativeEventEmitter(NativeModules.VideoTrim);
  //   const subscription = eventEmitter.addListener('VideoTrim', (event) => {
  //     switch (event.name) {
  //       case 'onShow': {
  //         console.log('onShowListener', event);
  //         break;
  //       }
  //       case 'onHide': {
  //         console.log('onHide', event);
  //         break;
  //       }
  //       case 'onStartTrimming': {
  //         console.log('onStartTrimming', event);
  //         break;
  //       }
  //       case 'onFinishTrimming': {
  //         createVideoThumbnail(event)
  //         //console.log('onFinishTrimming', event);
  //         break;
  //       }
  //       case 'onCancelTrimming': {
  //         console.log('onCancelTrimming', event);
  //         break;
  //       }
  //       case 'onError': {
  //         console.log('onError', event);
  //         break;
  //       }
  //     }
  //   });

  //   return () => {
  //     subscription.remove();
  //   };
  // }, []);


  useEffect(() => {
    if (!NativeModules.VideoTrim) {
      console.warn('Native module VideoTrim not found.');
      return;
    }
  
    const eventEmitter = new NativeEventEmitter(NativeModules.VideoTrim);
  
    const subscription = eventEmitter.addListener('VideoTrim', (event) => {
      switch (event.name) {
        case 'onShow':
          console.log('onShowListener', event);
          break;
        case 'onHide':
          console.log('onHide', event);
          break;
        case 'onStartTrimming':
          console.log('onStartTrimming', event);
          break;
        case 'onFinishTrimming':
          createVideoThumbnail(event);
          break;
        case 'onCancelTrimming':
          console.log('onCancelTrimming', event);
          break;
        case 'onError':
          console.log('onError', event);
          break;
        default:
          console.log('Unknown event:', event);
      }
    });
  
    return () => {
      subscription.remove();
    };
  }, []);
  

 
  const TakePhotoRecord=async()=>{
    if(cameraType=='front'){
    const photo = await camera.current.takePhoto({flash: 'off'});
     await onImageEdit(`file://${photo.path}`) 
    }
    else{
      const photo = await camera.current.takePhoto({flash});
       await onImageEdit(`file://${photo.path}`) 
    }
 }

 const onImageEdit = async (photo) => {
  console.log(photo);
  try {
    const path = await PhotoEditor.open({
      path: photo,
      stickers,
    });
   setOpenCamera(false)
   ImageCrop(path);
  //  navigation.navigate('PostUpload',{
  //   typeUpload:'post',
  //   postResult:path,
  //   videoThumbnail:'',
  //   postType:'image',
  //   })
  } catch (e) {
    console.log('e', e);
  }
};

const ImageCrop=async(path)=>{
  const result=await ImagePicker.openCropper({
    path: path,
    width: 1800,
    height: 3200
  });
  setOpenCamera(false)
  console.log(result.path);
       navigation.navigate('PostUpload',{
    typeUpload:'post',
    postResult:result.path,
    videoThumbnail:'',
    postType:'image',
    })
  
}


      function VideoTrim(video){
        try{
          isValidVideo(video.path || '').then((res) =>
                    console.log(res)
                );
                showEditor(video.path || '', {
                  maxDuration: 90,
                });
              }catch(error){
                console.log(error.message)
              }
        }
 

 async function GetPostFromGallery(){
  ImagePicker.openPicker({mediaType: deviceType,}).then( async (coverimg) => {
    console.log(coverimg.mime.split('/')[0]);
    if(coverimg.mime.split('/')[0]=='image'){
     await onImageEdit(`${coverimg.path}`) 
    }else if(coverimg.mime.split('/')[0]=='video'){
     await VideoTrim(coverimg);
    }
   // console.log(coverimg.path)
  }).catch(err => {
    console.log(err);
   });
 
}
  
 async function VideoRecordStart(){
  setVideoStart(!videoStart);
  setIsActive(!isActive)
  try{
  camera.current.startRecording({
    flash,
    onRecordingFinished: (video) => VideoTrim(video),
    onRecordingError: (error) => console.error(error),
  })
   }
  catch(error){
    console.warn(error.message)
  }
}

async function VideoRecordStop(){
  setIsActive(!isActive)
  setVideoStart(!videoStart);
  setRemainingSecs(0)
  try{
  await camera.current.stopRecording()
  }catch(error){
    console.warn(error.message)
  }
}
 
  return (
    <View style={{flexGrow:1,backgroundColor:COLORS.black}}>
    <View style={{flex:5}}>
      <Camera 
      device={front}
      ref={camera}
      isActive={true} 
      style={StyleSheet.absoluteFill} 
      photo={true}
      video={true}
      audio={true}
      />
     <TouchableOpacity style={styles.flash}  onPress={()=>
          setFlash((curvalue)=>(curvalue=='off'?'on':'off'))} >
        <Icon 
        name={flash=='off'?"flash-off":'flash'} 
        size={responsiveFontSize(3)} color={COLORS.white} />
      </TouchableOpacity>

      {dataType!='camera'&&
      <View style={{alignItems:'center'}}>
      <View style={styles.camera}>
        <Text style={{color:COLORS.white,fontSize:responsiveFontSize(2.5),fontWeight:'800'}}>{`${mins}:${secs}`}</Text>
        </View>
        </View> 
          } 

      <TouchableOpacity style={{
        position:'absolute',
        left:responsiveWidth(3),
        top:responsiveHeight(2),
        borderRadius:responsiveFontSize(4),
        padding:responsiveFontSize(1),
        backgroundColor:COLORS.transprant,
        }}  onPress={()=>setOpenCamera(false)} >
        <AntDesign 
        name={'closecircle'} 
        size={responsiveFontSize(3)} color={COLORS.white} />
      </TouchableOpacity>
   </View>
   <View style={{flex:1,flexDirection:'column',marginTop:responsiveHeight(2)}}>
   {deviceType=="any"&&videoStart==false&&  <View style={{flexDirection:'row'}}>
    <View style={{width:responsiveWidth(50),
  alignItems:'center',
  justifyContent:'center',
  height:responsiveHeight(3)}}> 
    <TouchableOpacity onPress={()=>setDataType('camera')}>
     <Text style={[{ fontSize:responsiveFontSize(1.8),
    fontWeight:'500',},{color:dataType=='camera'?COLORS.white:COLORS.darkGray}]}>Photo</Text>
    </TouchableOpacity>
    </View>  
    <View style={{width:responsiveWidth(50),
  alignItems:'center',
  justifyContent:'center',
  height:responsiveHeight(3)}}>
    <TouchableOpacity onPress={()=>setDataType('video')}>
     <Text style={[{ fontSize:responsiveFontSize(1.8),
    fontWeight:'500'},{color:dataType=='video'?COLORS.white:COLORS.darkGray}]}>Video</Text>
    </TouchableOpacity>
    </View>
    </View>}
 <View style={{flexDirection:'row',paddingHorizontal:responsiveFontSize(3),justifyContent:'space-between',alignItems:'center'}}>

  <TouchableOpacity onPress={()=>GetPostFromGallery()} >
     <MaterialIcons
                name='photo'
                style={{
                  fontSize: responsiveFontSize(4),
                  color:COLORS.white,
                }}/>
  </TouchableOpacity>
 {dataType=='camera'?
  <TouchableOpacity onPress={()=>TakePhotoRecord()}>
   <Icon name="radio-button-on" size={responsiveFontSize(11)} color="white" />
   </TouchableOpacity>
   :
   <>
   {isActive==false?
   <TouchableOpacity onPress={()=>VideoRecordStart()}>
   <MaterialIcons name="radio-button-checked" size={responsiveFontSize(11)} color="white" />
   </TouchableOpacity>:
   <TouchableOpacity onPress={()=>VideoRecordStop()}>               
   <CircularProgress
   value={remainingSecs}
   maxValue={60}
   radius={responsiveWidth(10)}
   textColor={'#ECF0F1'}
   activeStrokeColor={'#F39C12'}
   inActiveStrokeColor={"#9B59B6"}
   inActiveStrokeOpacity={0.5}
   inActiveStrokeWidth={10}
   activeStrokeWidth={10}
   titleColor={"#ECF0F1"}
   titleStyle={{fontWeight:'bold'}}
   />
   </TouchableOpacity>
    }
   </>
   }
     
    <TouchableOpacity onPress={()=>setCameraType((curvalue)=>(curvalue=='front'?'back':'front'))}>
      <Icon name="camera-reverse" size={responsiveFontSize(4)} color={cameraType=='front'?COLORS.white:COLORS.darkGray} />
    </TouchableOpacity>
 </View>

   </View>
   
</View>
  )
}

export default MCamera

const styles = StyleSheet.create({
  flash:{
    position:'absolute',
    right:responsiveWidth(3),
    top:responsiveHeight(2),
    borderRadius:responsiveFontSize(4),
    padding:responsiveFontSize(1),
    backgroundColor:COLORS.transprant,
  },
  camera:{
    padding:responsiveWidth(2),
        top:responsiveHeight(2),
        justifyContent:'center',
        alignItems:'center',
        width:responsiveWidth(30),
        borderRadius:responsiveWidth(10),
        backgroundColor:COLORS.transprant
  }
})