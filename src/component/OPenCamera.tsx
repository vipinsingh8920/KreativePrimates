import {
  StyleSheet,
  Modal,
  Text,
  TouchableOpacity,
  View,
  NativeEventEmitter,
  NativeModules,
  Platform,
} from 'react-native';
import React, {FC, useRef, useState, useEffect} from 'react';
import {
  Camera,
  useCameraDevice,
  CameraPosition,
} from 'react-native-vision-camera';
import stickers from './stickers.json';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import COLORS from './Colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ImagePicker from 'react-native-image-crop-picker';
import CircularProgress from 'react-native-circular-progress-indicator';
import PhotoEditor from '@baronha/react-native-photo-editor';
// import {createThumbnail} from 'react-native-create-thumbnail';
import {isValidVideo, showEditor} from 'react-native-video-trim';

type OPenCameraProps = {
  open: boolean;
  deviceType: string;
  closeCamera: (e: boolean) => void;
  image: (e: any) => void;
  video?: (e: any) => void;
  cropWidth?: number;
  cropHeight?: number;
};

const formatNumber = (number: string) => `0${number}`.slice(-2);
const getRemaining = (time: number) => {
  const mins: any = Math.floor(time / 60);
  const secs: any = time - mins * 60;
  return {mins: formatNumber(mins), secs: formatNumber(secs)};
};

const OPenCamera: FC<OPenCameraProps> = ({
  open,
  deviceType,
  closeCamera,
  image,
  video,
  cropWidth,
  cropHeight,
}) => {
  const camera = useRef(null);
  const [cameraType, setCameraType] = useState<CameraPosition>('front');
  const device = useCameraDevice(cameraType);
  const [flash, setFlash] = useState('off');
  const [dataType, setDataType] = useState('camera');
  const [remainingSecs, setRemainingSecs] = useState<number>(0);
  const {mins, secs} = getRemaining(remainingSecs);
  const [videoStart, setVideoStart] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [timeStamp] = useState('1000');

  const handleCameraError = (e: any) => {
    console.log('error', e);
  };

  async function createVideoThumbnail(path: any) {
    try {
      // const response = await createThumbnail({
      //   url: `file://${path.outputPath}`,
      //   timeStamp: parseInt(timeStamp, 10),
      // });
      // //closeCamera(false)
      // image({thumbnail: `file://${response.path}`, type: 'video', data: path});
    } catch (error: any) {
      console.log(error.message);
    }
  }

  function VideoTrim(video: any) {
    try {
      isValidVideo(video.path || '').then(res => console.log(res));
      showEditor(video.path || '', {
        maxDuration: 90,
      });
    } catch (error: any) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setRemainingSecs(remainingSecs => remainingSecs + 1);
      }, 1000);
      if (remainingSecs >= 60) {
        clearInterval(interval);
        // setIsActive(!isActive);
      }
    } else if (!isActive && remainingSecs !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, remainingSecs]);

  // useEffect(() => {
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
    const {VideoTrim} = NativeModules;

    if (!VideoTrim || Platform.OS !== 'android') {
      // Skip if the native module doesn't exist or platform isn't Android
      return;
    }

    const eventEmitter = new NativeEventEmitter(VideoTrim);

    const subscription = eventEmitter.addListener('VideoTrim', event => {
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
          console.log('Unknown VideoTrim event:', event);
      }
    });

    return () => {
      subscription.remove(); // Clean up the listener on unmount
    };
  }, []);

  const ImageCrop = async (path: any) => {
    console.log('kkkkkkk',path)
    let result: any;
    if (cropWidth > 0 && cropHeight > 0) {
      result = await ImagePicker.openCropper({
        path: path,
        width: cropWidth,
        height: cropHeight,
      });
    } else {
      result = await ImagePicker.openCropper({
        path: path,
        width: cropWidth,
        height: cropHeight,
      });
    }
    closeCamera(false)
    image({thumbnail: ``, type: 'image', data: result});
  };

  // const onImageEdit = async (photo:string) => {
  //   try {
  //     const path = await PhotoEditor.open({
  //       path: photo,
  //       stickers,
  //     });
  //    //setOpenCamera(false)
  //    ImageCrop(path);
  //   //  navigation.navigate('PostUpload',{
  //   //   typeUpload:'post',
  //   //   postResult:path,
  //   //   videoThumbnail:'',
  //   //   postType:'image',
  //   //   })
  //   } catch (e) {
  //     console.log('e', e);
  //   }
  // };

  const onImageEdit = async (photo: any) => {
   
    try {
      const imagePath =
        Platform.OS === 'ios' ? photo?.replace('file://', '') : photo.path;
        console.log('photot',imagePath)
      const path = await PhotoEditor.open({
        path: 'file://' + imagePath,
        onDone: editedImagePath => console.log('Edited:', editedImagePath),
        onCancel: () => console.log('Canceled'),
      });
      closeCamera(false)
      image({thumbnail: ``, type: 'image', data: path});
     // ImageCrop(path);
    } catch (e) {
      console.log('PhotoEditor error:', e);
    }
  };

  const TakePhotoRecord = async () => {
    
    if (cameraType == 'front') {
      const photo = await camera.current.takePhoto({flash: 'off'});
      await onImageEdit(`file://${photo.path}`);
    } else {
      const photo = await camera.current.takePhoto({flash: flash});
      await onImageEdit(`file://${photo.path}`);
    }
  };

  // const TakePhotoRecord = async () => {
  //   try {
  //     const photo = await ImagePicker.openCamera({
  //       cropping: false, // you can enable cropping if needed
  //       mediaType: 'photo',
  //       compressImageQuality: 0.8,
  //       useFrontCamera: cameraType === 'front',
  //       cropperToolbarTitle: 'Edit Image',
  //     });

  //     await onImageEdit(photo.path); // keep existing editor flow
  //   } catch (err) {
  //     console.log('Camera photo error:', err);
  //   }
  // };

  async function GetPostFromGallery() {
    ImagePicker.openPicker({mediaType: deviceType})
      .then(async coverimg => {
        console.log(coverimg.mime.split('/')[0]);
        if (coverimg.mime.split('/')[0] == 'image') {
          await onImageEdit(`${coverimg.path}`);
        } else if (coverimg.mime.split('/')[0] == 'video') {
          await VideoTrim(coverimg);
        }
        // console.log(coverimg.path)
      })
      .catch(err => {
        console.log(err);
      });
  }

  async function VideoRecordStart() {
    setVideoStart(!videoStart);
    setIsActive(!isActive);
    try {
      camera.current.startRecording({
        flash,
        onRecordingFinished: video => VideoTrim(video),
        onRecordingError: error => console.error(error),
      });
    } catch (error) {
      console.warn(error.message);
    }
  }
  async function VideoRecordStop() {
    setIsActive(!isActive);
    setVideoStart(!videoStart);
    setRemainingSecs(0);
    try {
      await camera.current.stopRecording();
    } catch (error) {
      console.warn(error.message);
    }
  }
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={open}
      onRequestClose={() => {
        closeCamera(false);
      }}>
      <View style={{flex: 8}}>
        <Camera
          device={device}
          ref={camera}
          isActive={true}
          style={StyleSheet.absoluteFill}
          photo={true}
          video={true}
          audio={true}
          onError={handleCameraError}
        />
        <TouchableOpacity
          style={styles.flash}
          onPress={() =>
            setFlash(curvalue => (curvalue == 'off' ? 'on' : 'off'))
          }>
          <Icon
            name={flash == 'off' ? 'flash-off' : 'flash'}
            size={responsiveFontSize(3)}
            color={COLORS.white}
          />
        </TouchableOpacity>
        {dataType != 'camera' && (
          <View style={{alignItems: 'center'}}>
            <View style={styles.camera}>
              <Text
                style={{
                  color: COLORS.white,
                  fontSize: responsiveFontSize(2.5),
                  fontWeight: '800',
                }}>{`${mins}:${secs}`}</Text>
            </View>
          </View>
        )}
        <TouchableOpacity
          style={{
            position: 'absolute',
            left: responsiveWidth(3),
            top: responsiveHeight(2),
            borderRadius: responsiveFontSize(4),
            padding: responsiveFontSize(1),
            backgroundColor: COLORS.transprant,
          }}
          onPress={() => closeCamera(false)}>
          <AntDesign
            name={'closecircle'}
            size={responsiveFontSize(3)}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          paddingTop: 10,
          backgroundColor: COLORS.black,
          flexDirection: 'column',
        }}>
        {deviceType == 'any' && videoStart == false && (
          <View style={{flexDirection: 'row'}}>
            <View
              style={{
                width: responsiveWidth(50),
                alignItems: 'center',
                justifyContent: 'center',
                height: responsiveHeight(3),
              }}>
              <TouchableOpacity onPress={() => setDataType('camera')}>
                <Text
                  style={[
                    {fontSize: responsiveFontSize(1.8), fontWeight: '500'},
                    {
                      color:
                        dataType == 'camera' ? COLORS.white : COLORS.darkGray,
                    },
                  ]}>
                  Photo
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                width: responsiveWidth(50),
                alignItems: 'center',
                justifyContent: 'center',
                height: responsiveHeight(3),
              }}>
              <TouchableOpacity onPress={() => setDataType('video')}>
                <Text
                  style={[
                    {fontSize: responsiveFontSize(1.8), fontWeight: '500'},
                    {
                      color:
                        dataType == 'video' ? COLORS.white : COLORS.darkGray,
                    },
                  ]}>
                  Video
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: responsiveFontSize(3),
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <TouchableOpacity onPress={() => GetPostFromGallery()}>
            <MaterialIcons
              name="photo"
              style={{
                fontSize: responsiveFontSize(4),
                color: COLORS.white,
              }}
            />
          </TouchableOpacity>
          {dataType == 'camera' ? (
            <TouchableOpacity onPress={() => TakePhotoRecord()}>
              <Icon
                name="radio-button-on"
                size={responsiveFontSize(11)}
                color="white"
              />
            </TouchableOpacity>
          ) : (
            <>
              {isActive == false ? (
                <TouchableOpacity onPress={() => VideoRecordStart()}>
                  <MaterialIcons
                    name="radio-button-checked"
                    size={responsiveFontSize(11)}
                    color="white"
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => VideoRecordStop()}>
                  {/* <CircularProgress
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
 /> */}
                </TouchableOpacity>
              )}
            </>
          )}

          <TouchableOpacity
            onPress={() =>
              setCameraType(curvalue =>
                curvalue == 'front' ? 'back' : 'front',
              )
            }>
            <Icon
              name="camera-reverse"
              size={responsiveFontSize(4)}
              color={cameraType == 'front' ? COLORS.white : COLORS.darkGray}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default OPenCamera;

const styles = StyleSheet.create({
  flash: {
    zIndex: 2,
    position: 'absolute',
    right: responsiveWidth(3),
    top: responsiveHeight(2),
    borderRadius: responsiveFontSize(4),
    padding: responsiveFontSize(1),
    backgroundColor: COLORS.transprant,
  },
  camera: {
    zIndex: 2,
    padding: responsiveWidth(2),
    top: responsiveHeight(2),
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(30),
    borderRadius: responsiveWidth(10),
    backgroundColor: COLORS.transprant,
  },
});
