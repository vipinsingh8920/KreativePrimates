import {
  StyleSheet,
  Modal,
  Animated,
  ImageBackground,
  NativeEventEmitter,
  NativeModules,
  Platform,
  PermissionsAndroid,
  TouchableOpacity,
  View,
  Image,
  Text,
  SafeAreaView,
  Easing,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, {FC, useCallback, useEffect, useRef, useState} from 'react';
import ChatHeader from './ChatHeader';
import MessagesList from './MessagesList';
import ChatInput from './ChatInput';
import PhotoEditor from '@baronha/react-native-photo-editor';
// import DocumentPicker from 'react-native-document-picker';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SendAudio from './SendAudio';
import COLORS from '../../component/Colors';
import OPenCamera from '../../component/OPenCamera';
import {
  Bubble,
  GiftedChat,
  InputToolbar,
  Send,
  Composer,
  Actions,
} from 'react-native-gifted-chat';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import firestore from '@react-native-firebase/firestore';
import {useAppSelector} from '../../redux/hooks';
import {DocumentUplod, postData} from '../../lib/axios';
import Loader from '../../component/Loader';
import InChatFileTransfer from '../../component/InChatFileTransfer';
import InChatViewFile from '../../component/InChatViewFile';
import ParsedText from 'react-native-parsed-text';
import moment from 'moment';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Video from 'react-native-video';
import RBSheet from 'react-native-raw-bottom-sheet';
import {giftedChatMessage} from '../../lib/firebase';
import {useNavigation} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import stickers from '../../component/stickers.json';
import {launchCamera} from 'react-native-image-picker';
import {isValidVideo, showEditor} from 'react-native-video-trim';
// import {createThumbnail} from 'react-native-create-thumbnail';
import EmojiSelector from 'react-native-emoji-selector';
import RNFS from 'react-native-fs';
import MakeCallSheet from './CallSheet/MakeCallSheet';

type ChatScreenProps = {
  route: any;
};
const includeExtra = true;
const ChatScreen: FC<ChatScreenProps> = ({route}) => {
  const {userData}: any = useAppSelector(state => state.user);
  const param = route.params.data;

  console.log('hhhhhhhhhhh',param)
 
  const refRBSheet: any = useRef();
  const scale = useRef(new Animated.Value(0)).current;
  const [fileVisible, setFileVisible] = useState(false);
  const [auth_user_id, setAuthUserId] = useState<string>(userData.user.id);
  const [auth_user_image, setAuthUserImage] = useState<string>(
    userData.user.user_detail.profile_img,
  );
  const [auth_user_name, setAuthUsername] = useState<string>(
    userData.user.name,
  );
  const [messages, setMessages] = useState<any>([]);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [isAttachImage, setIsAttachImage] = useState<boolean>(false);
  const [fileUrl, setFileUrl] = useState<string>('');
  const [imagePath, setImagePath] = useState<string>('');
  const [filePath, setFilePath] = useState<string>('');
  const [isloading, setIsLoading] = useState<boolean>(false);
  const [viewFile, setViewFile] = useState<string>('');
  const [isAttachFile, setIsAttachFile] = useState<boolean>(false);
  const [modelVideo, setModelVideo] = useState<boolean>(false);
  const [fileModal, setFileModal] = useState<boolean>(false);
  const [videoPlayUrl, setVideoPlayUrl] = useState<string>('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [text, setText] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  const [timeStamp] = useState('1000');
  const navigation = useNavigation();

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

    // Ensure the native module exists and is Android-specific
    if (!VideoTrim || Platform.OS !== 'android') {
      console.warn(
        'VideoTrim native module is not available or unsupported on this platform.',
      );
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
          console.log('Unhandled VideoTrim event:', event);
      }
    });

    return () => {
      subscription.remove(); // Clean up listener on unmount
    };
  }, []);

  const options = [
    {
      title: 'Camera',
      icon: 'camera',
      action: () => documentOpen('camera'),
    },
    {
      title: 'Document',
      icon: 'copy1',
      action: () => documentOpen('document'),
    },
  ];
  const documentOpen = (type: string) => {
    setFileModal(false);
    if (type == 'camera') {
      setOpen(true);
    } else {
      DocumentPickerData();
    }
  };
  //audio Permission
  const audioPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);

        console.log('write external stroage', grants);

        if (
          grants['android.permission.WRITE_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.READ_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.RECORD_AUDIO'] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log('permissions granted');
        } else {
          console.log('All required permissions not granted');

          return;
        }
      } catch (err) {
        console.warn(err);

        return;
      }
    }
  };

  useEffect(() => {
    audioPermission();
  }, []);
  //const [text,setText]=useState<any>('kulwant');

  useEffect(() => {
    // getAllMessages()
    const messageRef = firestore()
      .collection('chatsrooms')
      .doc(param.conversion_id)
      .collection('messages')
      .orderBy('createdAt', 'desc');

    const unSubscribe = messageRef.onSnapshot(querySnap => {
      if (querySnap !== null) {
        const allmsg = querySnap.docs.map(docSanp => {
          const data = docSanp.data();
          if (data.createdAt) {
            return {
              ...docSanp.data(),
              createdAt: docSanp.data().createdAt.toDate(),
            };
          } else {
            return {
              ...docSanp.data(),
              createdAt: new Date(),
            };
          }
        });
        setMessages(allmsg);
      }
    });

    return () => {
      unSubscribe();
    };
  }, []);

  function bytesToSize(bytes: number) {
    let i = Math.floor(Math.log(bytes) / Math.log(1000));
    let fileSize: number = (bytes / Math.pow(1000, i)).toFixed(2) * 1;

    if (fileSize > 10 && i > 2) {
      return false;
    } else {
      return true;
    }
  }

  const DocumentPickerData = async () => {
    // try {
    //   setIsLoading(true);
    //   const doc: any = await DocumentPicker.pick();
    //   const sizeValid = bytesToSize(doc[0].size);
    //   if (sizeValid) {
    //     console.log('document', doc);
    //     setIsAttachFile(true);
    //     setFilePath(doc);
    //     const document = await DocumentUplod(doc[0].uri, 'file');
    //     setFileUrl(document.data);
    //     setIsLoading(false);
    //     console.log('se', document);
    //   } else {
    //     setIsLoading(false);
    //     console.log('error');
    //   }
    //   setIsLoading(false);
    // } catch (err) {
    //   if (DocumentPicker.isCancel(err))
    //     console.log('User cancelled the upload', err);
    //   else console.log(err);
    // }
    setIsLoading(false);
  };

  async function removePath(type: string) {
    if (type == 'image') {
      try {
        console.log(fileUrl, type);
        setIsLoading(true);
        await postData('removeImage', {fileUrl: fileUrl});
        setIsLoading(false);
        setImagePath('');
      } catch (error: any) {
        setIsLoading(false);
        console.log(error.message);
      }
    } else {
      setFilePath('');
    }
  }

  function ShowUploadDocument(filePath: any) {
    setViewFile(filePath);
    setFileVisible(true);
  }

  const VideoPlayFunction = (type: string, url: string) => {
    if (type == 'open') {
      setVideoPlayUrl(url);
      setModelVideo(true);
    } else {
      setVideoPlayUrl('');
      setModelVideo(false);
    }
  };

  const renderChatFooter = useCallback(() => {
    if (imagePath) {
      return (
        <View style={styles.chatFooter}>
          <Image
            source={{uri: imagePath}}
            style={{height: 75, width: 75, marginTop: 6, borderRadius: 10}}
          />
          <TouchableOpacity
            onPress={() => removePath('image')}
            style={styles.buttonFooterChatImg}>
            <Text style={styles.textFooterChat}>X</Text>
          </TouchableOpacity>
        </View>
      );
    }
    if (filePath) {
      return (
        <View style={styles.chatFooter}>
          <InChatFileTransfer filePath={filePath} type="send" />
          <TouchableOpacity
            onPress={() => removePath('pdf')}
            style={styles.buttonFooterChat}>
            <Text style={styles.textFooterChat}>X</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return null;
  }, [filePath, imagePath]);

  const onSendEmptyMessage = useCallback(async () => {
    if (isAttachImage) {
      giftedChatMessage(
        '',
        auth_user_id,
        auth_user_name,
        auth_user_image,
        fileUrl,
        'image',
        param.id,
        setFileUrl,
        setImagePath,
        setIsAttachImage,
        setMessages,
        param.conversion_id,
        setIsAttachFile,
        setFilePath,
      );
    } else if (isAttachFile) {
      giftedChatMessage(
        '',
        auth_user_id,
        auth_user_name,
        auth_user_image,
        fileUrl,
        'file',
        param.id,
        setFileUrl,
        setImagePath,
        setIsAttachImage,
        setMessages,
        param.conversion_id,
        setIsAttachFile,
        setFilePath,
      );
    }
  }, [filePath, imagePath, isAttachFile, isAttachImage, fileUrl]);

  const onSend = useCallback(
    async (messages = []) => {
      const [messageToSend] = messages;
      if (isAttachImage) {
        giftedChatMessage(
          messageToSend.text,
          auth_user_id,
          auth_user_name,
          auth_user_image,
          fileUrl,
          'image',
          param.id,
          setFileUrl,
          setImagePath,
          setIsAttachImage,
          setMessages,
          param.conversion_id,
          setIsAttachFile,
          setFilePath,
        );
      } else if (isAttachFile) {
        giftedChatMessage(
          messageToSend.text,
          auth_user_id,
          auth_user_name,
          auth_user_image,
          fileUrl,
          'file',
          param.id,
          setFileUrl,
          setImagePath,
          setIsAttachImage,
          setMessages,
          param.conversion_id,
          setIsAttachFile,
          setFilePath,
        );
      } else {
        giftedChatMessage(
          messageToSend.text,
          auth_user_id,
          auth_user_name,
          auth_user_image,
          fileUrl,
          'text',
          param.id,
          setFileUrl,
          setImagePath,
          setIsAttachImage,
          setMessages,
          param.conversion_id,
          setIsAttachFile,
          setFilePath,
        );
      }
    },
    [filePath, imagePath, isAttachFile, isAttachImage, fileUrl],
  );

  const scrollToBottomComponent = () => {
    console.log('helllo');
  };
  const CloseAudionModel = () => {
    setIsVisible(!isVisible);
  };
  const renderBubble = (props: any) => {
    const {currentMessage} = props;

    if (currentMessage.file && currentMessage.file.url) {
      return (
        <TouchableOpacity
          style={{
            ...styles.fileContainer,
            backgroundColor:
              props.currentMessage.user._id === auth_user_id
                ? COLORS.green2
                : 'green',
            borderBottomLeftRadius:
              props.currentMessage.user._id === auth_user_id ? 15 : 5,
            borderBottomRightRadius:
              props.currentMessage.user._id === auth_user_id ? 5 : 15,
          }}
          onPress={() => ShowUploadDocument(currentMessage.file.url)}>
          <InChatFileTransfer
            // style={{marginTop: -10}}
            type="show"
            filePath={currentMessage.file.url}
          />

          <View style={{flexDirection: 'column'}}>
            <ParsedText
              style={{
                ...styles.fileText,
                color:
                  currentMessage.user._id === route.params.myId
                    ? 'white'
                    : 'black',
              }}>
              {currentMessage.text}
            </ParsedText>
            <View style={{flexDirection: 'row'}}>
              <ParsedText
                style={{
                  ...styles.filetime,
                  color:
                    currentMessage.user._id === route.params.myId
                      ? 'white'
                      : 'black',
                }}>
                {moment(currentMessage.createdAt).format('hh:mm A')}
              </ParsedText>
              <Text style={{marginRight: 10}}>✓</Text>
            </View>
          </View>
        </TouchableOpacity>
      );
    }
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: COLORS.green2,
            marginBottom: responsiveHeight(1),
          },
          left: {
            backgroundColor: COLORS.bag11Bg,
            marginBottom: responsiveHeight(1),
          },
        }}
        tickStyle={{
          fontSize: responsiveFontSize(2),
          color: props.currentMessage.seen
            ? COLORS.doubleTickColor
            : COLORS.white,
        }}
        textStyle={{
          left: {
            color: COLORS.white,
            fontWeight: '600',
          },
          right: {
            color: COLORS.white,
            fontWeight: '600',
          },
        }}
        timeTextStyle={{
          left: {
            color: COLORS.white,
            fontWeight: '600',
          },
          right: {
            color: COLORS.white,
            fontWeight: '600',
          },
        }}
      />
    );
  };

  async function imageUpload(imagePath: any) {
    setIsLoading(true);
    let fileName: any = '';
    let thumbnail: any = '';
    if (imagePath.type == 'video') {
      thumbnail = await DocumentUplod(imagePath.thumbnail, 'image');
      fileName = await DocumentUplod(
        `file://${imagePath.data.outputPath}`,
        imagePath.type,
      );

      const newMessage = {
        _id: `${Date.now()}${auth_user_id}`,
        text: '',
        user: {
          _id: auth_user_id,
          name: auth_user_name,
          avatar: `${auth_user_image}`,
        },
        image: '',
        thumbnail: thumbnail.data,
        video: fileName.data,
        audio: '',
        sentBy: auth_user_id,
        sentTo: param.id,
        createdAt: new Date(),
        sent: true,
        file: {
          url: '',
        },
      };

      setMessages((previousMessages: any) =>
        GiftedChat.append(previousMessages, newMessage),
      );
      await firestore()
        .collection('chatsrooms')
        .doc(param.conversion_id)
        .collection('messages')
        .add({
          ...newMessage,
          createdAt: firestore.FieldValue.serverTimestamp(),
        });
      setFileUrl('');
      setIsLoading(false);
      console.log('if');
    } else {
      fileName = await DocumentUplod(`${imagePath.data}`, imagePath.type);
      setIsAttachImage(true);
      setFileUrl(fileName.data);
      setOpen(false);
      setImagePath(imagePath.data);
      setIsLoading(false);
      console.log('else');
    }
  }

  const renderMessageVideo = (props: any) => {
    const {currentMessage} = props;
    return (
      <View style={{padding: 7}}>
        <TouchableOpacity
          onPress={() => VideoPlayFunction('open', `${currentMessage.video}`)}>
          <ImageBackground
            source={{uri: currentMessage.thumbnail}}
            style={{
              height: responsiveWidth(25),
              width: responsiveWidth(25),
              borderRadius: 10,
              opacity: 0.5,
              alignSelf: 'stretch',
              justifyContent: 'center',
            }}
            resizeMode="cover">
            <View
              style={{
                alignSelf: 'center',
                justifyContent: 'center',
                alignItems: 'center',
                width: responsiveFontSize(4.5),
                height: responsiveFontSize(4.5),
                backgroundColor: COLORS.white,
                borderRadius: responsiveFontSize(4),
              }}>
              <AntDesign
                name="play"
                style={{alignSelf: 'center'}}
                size={responsiveFontSize(4)}
              />
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </View>
    );
  };

  function resizeBox(to: number) {
    to === 1 && setFileModal(true);
    Animated.timing(scale, {
      toValue: to,
      useNativeDriver: true,
      duration: 200,
      easing: Easing.linear,
    }).start(() => to === 0 && setFileModal(false));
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

  // function VideoTrim(video: any) {
  //   try {
  //     isValidVideo(video || '').then(res => console.log(res));
  //     showEditor(video || '', {
  //       maxDuration: 90,
  //     });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  const VideoTrim = async (video: any) => {
    const inputPath = typeof video === 'string' ? video : video?.path;

    console.log('📦 Received video path:', inputPath);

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
      // imageUpload({thumbnail: ``, type: 'image', data: result});
      console.log('✅ Trimmed video result:', result);
    } catch (err) {
      console.error('❌ VideoTrim error:', err);
    }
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

  const onImageEdit = async (photo: any) => {
    try {
      // Step 1: Strip `file://` prefix on iOS
      const tempPath =
        Platform.OS === 'ios' ? photo.path.replace('file://', '') : photo.path;

      // Step 2: Copy to a safe location
      const safePath = `${RNFS.DocumentDirectoryPath}/${Date.now()}.jpg`;
      await RNFS.copyFile(tempPath, safePath);

      // Step 3: Wait a bit to ensure copy finishes
      await new Promise(resolve => setTimeout(resolve, 300));

      // Step 4: Create proper editor path (add 'file://' back for iOS)
      const editorPath =
        Platform.OS === 'ios' ? `file://${safePath}` : safePath;

      console.log('📸 Editing image at:', editorPath);

      // Step 5: Launch photo editor
      const result = await PhotoEditor.open({
        path: editorPath,
        hiddenControls: [], // Optional
      });

      console.log('✅ Edited result:', result);

      imageUpload({thumbnail: ``, type: 'image', data: result});
    } catch (e) {
      console.error('PhotoEditor error:', e);
    }
  };

  // const onImageEdit = async (photo: any) => {
  //   try {
  //     const imagePath =
  //       Platform.OS === 'ios' ? photo.path?.replace('file://', '') : photo.path;

  //     const path = await PhotoEditor.open({
  //       path: 'file://' + imagePath,
  //       onDone: editedImagePath => console.log('Edited:', editedImagePath),
  //       onCancel: () => console.log('Canceled'),
  //     });

  //     imageUpload({thumbnail: ``, type: 'image', data: path});
  //   } catch (e) {
  //     console.log('PhotoEditor error:', e);
  //   }
  // };

  async function createVideoThumbnail(path: any) {
    try {
      // const response = await createThumbnail({
      //   url: `file://${path.outputPath}`,
      //   timeStamp: parseInt(timeStamp, 10),
      // });
      // imageUpload({
      //   thumbnail: `file://${response.path}`,
      //   type: 'video',
      //   data: path,
      // });
    } catch (error) {
      console.log(error);
    }
  }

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
        <TouchableOpacity
          style={{width: '100%', height: 40, flexDirection: 'row'}}
          onPress={() => documentOpen('document')}>
          <AntDesign name="copy1" size={20} color={COLORS.blue} />
          <Text style={styles.bottomSliderFont}>Document</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{width: '100%', height: 40, flexDirection: 'row'}}
          onPress={() => {
            setSheetOpen(true);
          }}>
          <AntDesign name="copy1" size={20} color={COLORS.blue} />
          <Text style={styles.bottomSliderFont}>Make Call Sheet +</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderMessageImage = ({currentMessage}) => {
    return (
      <TouchableOpacity
        onPress={async () => {
          let ext = await GetExt(currentMessage.image);
          setExt(ext);
          setPreviewImageUri(currentMessage.image);
          setPreviewVisible(true);
        }}>
        <Image
          source={{uri: currentMessage.image}}
          style={{
            width: 150,
            height: 100,
            borderRadius: 10,
            margin: 3,
            resizeMode: 'cover',
          }}
        />
      </TouchableOpacity>
    );
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss(), setShowEmoji(false);
      }}
      style={{}}>
      {!sheetOpen ? (
        <View style={{flex: 1, backgroundColor: COLORS.white}}>
          <ChatHeader
            onPress={() => navigation.navigate('GroupDetail', {data: param})}
            username={'kulwant'}
            onlineStatus={'online'}
            group={param.type}
            userDetail={param}
          />
          <GiftedChat
            scrollToBottom
            scrollToBottomComponent={scrollToBottomComponent}
            alwaysShowSend
            messages={messages}
            text={text}
            onInputTextChanged={t => setText(t)}
            onSend={(messages: any) => onSend(messages)}
            renderInputToolbar={props => {
              return (
                <>
                  <InputToolbar
                    {...props}
                    containerStyle={{
                      backgroundColor: COLORS.white,
                      marginBottom: responsiveHeight(0.5),
                      borderTopWidth: 1,
                      borderTopColor: COLORS.white,
                      borderColor: COLORS.white,
                      borderRadius: responsiveWidth(4),
                    }}
                  />
                  {showEmoji && (
                    <EmojiSelector
                      onEmojiSelected={emoji => setText(prev => prev + emoji)}
                      showSearchBar={false}
                      showHistory={true}
                      // category="all" // ✅ use string instead of Categories.ALL
                      columns={8}
                    />
                  )}
                </>
              );
            }}
            textInputProps={{
              color: COLORS.black,
              borderColor: COLORS.green,
              borderWidth: 1,
              borderRadius: 10,
            }}
            renderActions={props => {
              return (
                <Actions
                  {...props}
                  icon={() => (
                    <Entypo
                      size={responsiveFontSize(3)}
                      name="emoji-happy"
                      color={COLORS.green}
                      onPress={() => setShowEmoji(true)}
                    />
                  )}
                />
              );
            }}
            renderMessageVideo={renderMessageVideo}
            renderBubble={renderBubble}
            renderChatFooter={renderChatFooter}
            renderSend={props => {
              const {text, onSend} = props;
              return (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    height: 50,
                  }}>
                  <View>
                    <TouchableOpacity
                      style={{paddingLeft: 4, marginRight: responsiveWidth(2)}}
                      onPress={() => refRBSheet.current.open()}>
                      <MaterialIcons
                        name="attach-file"
                        size={responsiveFontSize(3)}
                        color={COLORS.green}
                      />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => {
                      if (text && onSend) {
                        onSend({text: text.trim()}, true);
                      } else {
                        onSendEmptyMessage();
                      }
                    }}>
                    <FontAwesome
                      style={{marginRight: responsiveWidth(2.4)}}
                      name="send"
                      size={responsiveFontSize(3)}
                      color={COLORS.green}
                    />
                  </TouchableOpacity>
                </View>
              );
            }}
            user={{
              _id: auth_user_id,
            }}
          />
          <SendAudio
            isVisible={isVisible}
            CloseAudionModel={CloseAudionModel}
            data={'route.params'}
          />

          <OPenCamera
            open={open}
            deviceType={'any'}
            closeCamera={setOpen}
            image={imageUpload}
          />

          <Loader visible={isloading} />
          <Modal
            visible={fileModal}
            transparent
            onRequestClose={() => resizeBox(0)}>
            <SafeAreaView
              onTouchStart={() => resizeBox(0)}
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
              }}>
              <View style={styles.popup}>
                {options.map((item, index) => (
                  <TouchableOpacity
                    style={[
                      styles.option,
                      {borderBottomWidth: index == options.length - 1 ? 0 : 1},
                    ]}
                    key={index}
                    onPress={item.action}>
                    <Text
                      style={{
                        color: COLORS.bag10Bg,
                        fontSize: responsiveFontSize(2.2),
                        fontWeight: '500',
                      }}>
                      {item.title}
                    </Text>
                    <AntDesign
                      name={item.icon}
                      style={{marginLeft: 10}}
                      size={responsiveFontSize(2.3)}
                      color={COLORS.bag10Bg}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </SafeAreaView>
          </Modal>
          {/* <InChatViewFile
              visible={fileVisible}
              onClose={() => setFileVisible(false)}
              filePath={viewFile}
            /> */}

          <Modal visible={modelVideo}>
            <View
              style={{
                flexGrow: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  backgroundColor: COLORS.white,
                  width: responsiveWidth(95),
                  height: responsiveHeight(70),
                  borderRadius: responsiveFontSize(1),
                }}>
                <TouchableOpacity
                  onPress={() => VideoPlayFunction('close', '')}
                  style={{padding: responsiveFontSize(0.6)}}>
                  <Entypo
                    name="circle-with-cross"
                    color={COLORS.black}
                    size={responsiveFontSize(3.7)}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    width: responsiveWidth(95),
                    height: responsiveHeight(63),
                  }}>
                  {videoPlayUrl != '' && (
                    <Video
                      paused={modelVideo}
                      source={{uri: `${videoPlayUrl}`}}
                      style={StyleSheet.absoluteFill}
                      onLoadStart={() => {
                        console.log('...I am onLoadStart...');
                        setIsLoading(true);
                      }}
                      onLoad={() => {
                        console.log('...I am onLoad...');
                        setIsLoading(false);
                      }}
                      mute={true}
                      controls={true}
                      repeat={true}
                    />
                  )}
                </View>
              </View>
            </View>
          </Modal>

          <RBSheet
            height={responsiveHeight(33)}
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
          <View style={{height: responsiveHeight(2)}} />
        </View>
      ) : (
        <MakeCallSheet sheetOpen={sheetOpen} setSheetOpen={setSheetOpen} />
      )}
    </TouchableWithoutFeedback>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  chatFooter: {
    backgroundColor: COLORS.appLogoGray,
    borderColor: COLORS.appLogoGray,
    borderWidth: 2,
    height: responsiveHeight(12),
    borderRadius: 10,
  },
  buttonFooterChatImg: {
    position: 'absolute',
    backgroundColor: COLORS.green2,
    borderRadius: 12.5,
    left: 60,
    width: 25,
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textFooterChat: {},
  buttonFooterChat: {
    position: 'absolute',
    backgroundColor: COLORS.green2,
    borderRadius: 12.5,
    left: responsiveWidth(67),
    width: 25,
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileContainer: {
    borderRadius: 15,
    marginBottom: 10,
    backgroundColor: 'red',
  },
  fileText: {
    fontSize: 16,
    lineHeight: 20,
    marginTop: 5,
    marginBottom: 5,
    marginLeft: 10,
    marginRight: 10,
    fontWeight: '900',
  },
  filetime: {
    fontSize: 10,
    backgroundColor: 'transparent',
    textAlign: 'right',
    lineHeight: 20,
    marginTop: 5,
    marginBottom: 5,
    marginLeft: 10,
    marginRight: 10,
    fontWeight: '900',
  },
  popup: {
    borderRadius: 8,
    borderColor: COLORS.bag10Bg,
    borderWidth: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    position: 'absolute',
    bottom: 60,
    right: 4,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomColor: COLORS.bag11Bg,
  },
  bottomSliderFont: {
    marginLeft: 15,
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
  },
});
