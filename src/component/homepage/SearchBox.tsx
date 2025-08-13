import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  NativeEventEmitter,
  NativeModules,
  Platform,
} from 'react-native';
import React, {FC, useState, useRef, useEffect} from 'react';
import COLORS from '../Colors';
import Icon from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import {isValidVideo, showEditor} from 'react-native-video-trim';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import ImagePicker from 'react-native-image-crop-picker';
import {launchCamera} from 'react-native-image-picker';
import PhotoEditor from '@baronha/react-native-photo-editor';
import stickers from '../stickers.json';
// import {createThumbnail} from 'react-native-create-thumbnail';
import {useNavigation} from '@react-navigation/native';
import RNFS from 'react-native-fs';

interface searchBoxProps {
  uname?: string;
}

const includeExtra = true;
const SearchBox: FC<searchBoxProps> = ({uname}) => {
  const refRBSheet: any = useRef();
  const navigation = useNavigation();
  const [timeStamp] = useState('1000');
  const [youtrThink, setYourThink] = useState<string>('');

  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.VideoTrim);
    const subscription = eventEmitter.addListener('VideoTrim', event => {
      switch (event.name) {
        case 'onShow': {
          console.log('onShowListener', event);
          break;
        }
        case 'onHide': {
          console.log('onHide', event);
          break;
        }
        case 'onStartTrimming': {
          console.log('onStartTrimming', event);
          break;
        }
        case 'onFinishTrimming': {
          createVideoThumbnail(event);
          console.log('onFinishTrimming', event);
          break;
        }
        case 'onCancelTrimming': {
          console.log('onCancelTrimming', event);
          break;
        }
        case 'onError': {
          console.log('onError', event);
          break;
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  // const onImageEdit = async (photo: any) => {

  //   try {
  //     const imagePath =
  //       Platform.OS === 'ios' ? photo.path?.replace('file://', '') : photo.path;
  //       console.log('object','file://' + imagePath)
  //       const path = await PhotoEditor.open({
  //         path: 'file://' + imagePath,
  //         onDone: (editedImagePath) => console.log('Edited:', editedImagePath),
  //         onCancel: () => console.log('Canceled'),
  //       });

  //     navigation.navigate('PostUpload', {
  //       typeUpload: 'post',
  //       postResult: path,
  //       videoThumbnail: '',
  //       postType: 'image',
  //     });
  //   } catch (e) {
  //     console.log('PhotoEditor error:', e);
  //   }
  // };

  const onImageEdit = async (photo: any) => {
    try {
      const tempPath =
        Platform.OS === 'ios' ? photo.path.replace('file://', '') : photo.path;

      const safePath = `${RNFS.DocumentDirectoryPath}/${Date.now()}.jpg`;
      await RNFS.copyFile(tempPath, safePath);

      await new Promise(resolve => setTimeout(resolve, 300));

      const editorPath =
        Platform.OS === 'ios' ? `file://${safePath}` : safePath;

      console.log('📸 Editing image at:', editorPath);

      const result = await PhotoEditor.open({
        path: editorPath,
        hiddenControls: [], 
      });

      console.log('✅ Edited result:', result);

      navigation.navigate('PostUpload', {
        typeUpload: 'post',
        postResult: result,
        videoThumbnail: '',
        postType: 'image',
      });
    } catch (e) {
      console.error('PhotoEditor error:', e);
    }
  };

  // function VideoTrim(video:any){
  //  let res =  showEditor(video || '', {
  //             maxDuration: 90,
  //           });
  //           console.log('object',res)
  //   // try{
  //   //   isValidVideo(video || '').then((res) =>
  //   //             console.log(res)
  //   //         );
  //   //         showEditor(video || '', {
  //   //           maxDuration: 90,
  //   //         });
  //   //       }catch(error){
  //   //         console.log(error)
  //   //       }
  //   }

  
  const VideoTrim = async (video: any) => {
    const inputPath = typeof video === 'string' ? video : video?.path;

    if (!inputPath) {
      console.warn('⚠️ No video path provided.');
      return;
    }

    try {
      const rawPath =
        Platform.OS === 'ios' ? inputPath.replace('file://', '') : inputPath;

      const safeVideoPath = `${RNFS.DocumentDirectoryPath}/${Date.now()}.mp4`;

      await RNFS.copyFile(rawPath, safeVideoPath);
      await new Promise(resolve => setTimeout(resolve, 300));

      const finalPath =
        Platform.OS === 'ios' ? 'file://' + safeVideoPath : safeVideoPath;

      const result = await showEditor(finalPath, {
        maxDuration: 60,
      });
      createVideoThumbnail(result);
      console.log('✅ Trimmed video result:', result);
    } catch (err) {
      console.error(' VideoTrim error:', err);
    }
  };

  async function createVideoThumbnail(path: any) {
    try {
      // const response = await createThumbnail({
      //   url: `file://${path.outputPath}`,
      //   timeStamp: parseInt(timeStamp, 10),
      // });
      // navigation.navigate('PostUpload', {
      //   typeUpload: 'post',
      //   postResult: `file://${path.outputPath}`,
      //   videoThumbnail: `file://${response.path}`,
      //   postType: 'video',
      // });
    } catch (error) {
      console.log(error);
    }
  }

  const CameraImage = () => {
    ImagePicker.openCamera({
      mediaType: 'photo',
      compressImageQuality: 0.5,
      cropping: true,
    })
      .then(image => {
        onImageEdit(image);
        refRBSheet.current.close();
      })
      .catch(err => {
        refRBSheet.current.close();
        console.log(err);
      });
  };
  const CameraVideo = async () => {
    try {
      const result = await launchCamera({
        saveToPhotos: true,
        formatAsMp4: true,
        durationLimit: 90,
        mediaType: 'video',
        includeExtra,
      });
      refRBSheet.current.close();
      await VideoTrim(result.assets[0].uri);
    } catch (error) {
      refRBSheet.current.close();
      console.log(error);
    }
  };

  ///using compressed image

  // const GalleryPicker = () => {
  //   ImagePicker.openPicker({mediaType: 'any'})
  //     .then(async coverimg => {
  //       if (coverimg.mime.split('/')[0] == 'image') {
  //         const result = await ImagePicker.openCropper({path: coverimg.path});
  //         await onImageEdit(result);
  //       } else if (coverimg.mime.split('/')[0] == 'video') {
  //         await VideoTrim(coverimg.path);
  //       }
  //       refRBSheet.current.close();
  //     })
  //     .catch(err => {
  //       refRBSheet.current.close();
  //       console.log(err);
  //     });
  // };

  const GalleryPicker = () => {
    ImagePicker.openPicker({
      mediaType: 'any',
      compressImageQuality: 0.5,
      compressImageMaxWidth: 1280,
      compressImageMaxHeight: 1280,
      cropping: false,
      writeTempFile: true,
    })
      .then(async coverimg => {
        if (coverimg.mime.split('/')[0] === 'image') {
          const result = await ImagePicker.openCropper({
            path: coverimg.path,
            width: coverimg.width,
            height: coverimg.height,
            compressImageQuality: 0.5,
            cropperToolbarTitle: 'Edit Image',
            includeBase64: false,
          });

          await onImageEdit(result);
        } else if (coverimg.mime.split('/')[0] === 'video') {
          await VideoTrim(coverimg.path);
        }
        refRBSheet.current.close();
      })
      .catch(err => {
        refRBSheet.current.close();
        console.log('Picker error:', err);
      });
  };

  function UserPrefence() {
    return (
      <View style={{flex: 1, width: '100%', padding: 20}}>
        <TouchableOpacity
          style={{width: '100%', height: 40, flexDirection: 'row'}}
          onPress={() => CameraImage()}>
          <Entypo name="image" size={20} color={COLORS.bag1Bg} />
          <Text style={styles.bottomSliderFont}>Capture Image</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{width: '100%', height: 40, flexDirection: 'row'}}
          onPress={() => CameraVideo()}>
          <Entypo name="video" size={20} color={COLORS.bag10Bg} />
          <Text style={styles.bottomSliderFont}>Capture Video</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{width: '100%', height: 40, flexDirection: 'row'}}
          onPress={() => GalleryPicker()}>
          <Entypo name="image" size={20} color={COLORS.green2} />
          <Text style={styles.bottomSliderFont}>Gallery</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const UploadYourThink = () => {
    if (youtrThink.trim()) {
      alert(youtrThink);
    }
  };

  return (
    <>
      <View style={styles.searchBoxContainer}>
        <TextInput
          placeholder={`What's on your mind, ${uname}`}
          placeholderTextColor={'#353535'}
          multiline={true}
          style={styles.searchBox}
          value={youtrThink}
          onChangeText={youtrThink => setYourThink(youtrThink)}
        />
        <TouchableOpacity onPress={() => UploadYourThink()}>
          <Icon
            name="cloud-upload-outline"
            size={30}
            color={'#000000'}
            style={{marginTop: 5, padding: 5}}
          />
        </TouchableOpacity>
        <RBSheet
          height={responsiveHeight(24)}
          closeOnPressMask={true}
          ref={refRBSheet}
          draggable={true}
          dragOnContent={true}
          closeOnPressBack={true}
          customStyles={{
            wrapper: {
              backgroundColor: COLORS.transprant,
            },
            draggableIcon: {
              backgroundColor: COLORS.black,
            },
            container: {
              backgroundColor: COLORS.light,
              borderTopLeftRadius: responsiveWidth(2),
              borderTopRightRadius: responsiveWidth(2),
              borderColor: COLORS.dark,
              borderWidth: responsiveWidth(0.3),
            },
          }}>
          <UserPrefence />
        </RBSheet>
      </View>
      <TouchableOpacity onPress={() => refRBSheet.current.open()}>
        <Icon
          name="camera-outline"
          size={20}
          color={'#000000'}
          style={{borderWidth: 1, borderRadius: 30, padding: 15}}
        />
      </TouchableOpacity>
    </>
  );
};

export default SearchBox;

const styles = StyleSheet.create({
  searchBoxContainer: {
    borderRadius: 30,
    width: '80%',
    borderWidth: 1,
    borderColor: COLORS.grey,
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  searchBox: {
    color: COLORS.black,
    width: '80%',
    padding: 15,
  },
  bottomSliderFont: {
    marginLeft: 15,
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
  },
});
