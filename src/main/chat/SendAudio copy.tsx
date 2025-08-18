import AudioRecorderPlayer, {
    AVEncoderAudioQualityIOSType,
    AVEncodingOption,
    AudioEncoderAndroidType,
    AudioSourceAndroidType,
    OutputFormatAndroidType,
    AudioSet,
    PlayBackType,
    RecordBackType,
  } from 'react-native-audio-recorder-player';
  import {
    Dimensions,
    PermissionsAndroid,
    Platform,
    Text,
    TouchableOpacity,
    View,
   
  } from 'react-native';
  import React, {Component} from 'react';
  import FontAwesome from 'react-native-vector-icons/FontAwesome';

  //import RNFetchBlob from 'rn-fetch-blob';
  import type {ReactElement} from 'react';
 import Modal from "react-native-modal";
  import COLORS from '../../component/Colors';
  import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

  //import firestore from '@react-native-firebase/firestore'
  
  interface State {
    isLoggingIn: boolean;
    isVisible: boolean,
    audioPlayPause: boolean,
    recordSecs: number;
    recordTime: string;
    currentPositionSec: number;
    currentDurationSec: number;
    playTime: string;
    duration: string;
    audioResult:string;
  }
  
  const screenWidth = Dimensions.get('screen').width;
  
  class Page extends Component<any, State> {
    //private dirs = RNFetchBlob.fs.dirs;
    private path = Platform.select({
      ios: undefined,
      android: undefined,
    });
  
    private audioRecorderPlayer: AudioRecorderPlayer;
  
    constructor(props: any) {
      super(props);
      this.state = {
        isLoggingIn: false,
        isVisible: true,
        audioPlayPause:false,
        recordSecs: 0,
        recordTime: '00:00:00',
        currentPositionSec: 0,
        currentDurationSec: 0,
        playTime: '00:00:00',
        duration: '00:00:00',
        audioResult:'',
      };
  
      this.audioRecorderPlayer = new AudioRecorderPlayer();
      this.audioRecorderPlayer.setSubscriptionDuration(0.1); // optional. Default is 0.5
    }
  
    public render(): ReactElement {
      let playWidth =
        (this.state.currentPositionSec / this.state.currentDurationSec) *
        (screenWidth - 56);
  
      if (!playWidth) {
        playWidth = 0;
      }
  
      return (
       
          <Modal isVisible={this.props.isVisible}>
          <View style={{ flex: 1,justifyContent:'center',alignItems:'center' }}>
          <View style={{backgroundColor:COLORS.white,width:responsiveWidth(50),height:responsiveHeight(30),borderRadius:responsiveFontSize(1.2)}}>
          <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
          <TouchableOpacity onPress = {this.modalClose} style={{margin:responsiveWidth(2)}}>
            <FontAwesome name="close" color={COLORS.black} size={responsiveFontSize(3)} />
          </TouchableOpacity>
          {this.state.audioResult&&
          <TouchableOpacity onPress = {this.sendAudioNote} style={{margin:responsiveWidth(2),padding:5,borderRadius:5,backgroundColor:COLORS.green}}>
            <Text style={{fontSize:responsiveFontSize(2),fontWeight:'600',color:COLORS.white}}>Send</Text>
          </TouchableOpacity>}
  
          {this.state.audioResult&&
          <View style={{flexDirection:'row'}}>
  
           {this.state.audioPlayPause?<TouchableOpacity onPress={()=>this.onStopPlay()} style={{margin:responsiveWidth(2)}}>
            <FontAwesome name="pause" color={COLORS.black} size={responsiveFontSize(2)} />
          </TouchableOpacity>:
          <TouchableOpacity onPress={()=>this.onStartPlay()} style={{margin:responsiveWidth(2)}}>
            <FontAwesome name="play" color={COLORS.black} size={responsiveFontSize(2)} />
          </TouchableOpacity>}
          {/* <TouchableOpacity onPress={()=>this.onStopPlay()} style={{margin:responsiveWidth(2)}}>
            <FontAwesome name="stop" size={responsiveFontSize(2)} />
          </TouchableOpacity> */}
          </View>}
  
          </View>
          <View style={{flexDirection:'column',justifyContent:'center',alignItems:'center',height:responsiveHeight(25)}}>
         <Text style={{color:COLORS.black,marginBottom:responsiveHeight(3)}}>
         {this.state.duration!='00:00:00'?`${this.state.playTime}/${this.state.duration}`:
          this.state.recordTime}
          </Text>
          <TouchableOpacity style={{backgroundColor:COLORS.red,
          borderRadius:responsiveWidth(7.5),
          justifyContent:'center',width:responsiveWidth(14),
          height:responsiveWidth(14)}}
          onLongPress={this.onStartRecord} onPressOut={this.onStopRecord}>
          <FontAwesome color={COLORS.black} style={{color:COLORS.white,alignSelf:'center'}} name='microphone' size={responsiveFontSize(5)} />
          </TouchableOpacity>
  
      
          
          </View>
        </View>
          </View>
        </Modal>
        
  
      );
    }
  
  
  
    private onStartRecord = async (): Promise<void> => {
     // alert('hello');
  // console.log('record-back', e);
        this.setState({
          audioResult:'',
          audioPlayPause:false,
          duration:'00:00:00',
        });
      const audioSet: AudioSet = {
        AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
        AudioSourceAndroid: AudioSourceAndroidType.MIC,
        AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
        AVNumberOfChannelsKeyIOS: 2,
        AVFormatIDKeyIOS: AVEncodingOption.aac,
        OutputFormatAndroid: OutputFormatAndroidType.AAC_ADTS,
      };
  
      console.log('audioSet', audioSet);
  
      const uri = await this.audioRecorderPlayer.startRecorder(
        this.path,
        audioSet,
      );
  
      this.audioRecorderPlayer.addRecordBackListener((e: RecordBackType) => {
        // console.log('record-back', e);
        this.setState({
          recordSecs: e.currentPosition,
          recordTime: this.audioRecorderPlayer.mmssss(
            Math.floor(e.currentPosition),
          ),
        });
      });
      console.log(`uri: ${uri}`);
    };
  
  
  
    
  
    private onStopRecord = async (): Promise<void> => {
      const result = await this.audioRecorderPlayer.stopRecorder();
      this.audioRecorderPlayer.removeRecordBackListener();
      this.setState({
        recordSecs: 0,
        audioResult:result,
      });
      console.log(result);
    };
  
    private onStartPlay = async (): Promise<void> => {
      console.log('onStartPlay', this.path);
  
      try {
        const msg = await this.audioRecorderPlayer.startPlayer(this.path);
  
        //? Default path
        // const msg = await this.audioRecorderPlayer.startPlayer();
        const volume = await this.audioRecorderPlayer.setVolume(1.0);
        console.log(`path: ${msg}`, `volume: ${volume}`);
  
        this.audioRecorderPlayer.addPlayBackListener((e: PlayBackType) => {
          console.log('playBackListener', e);
          this.setState({
            audioPlayPause:true,
            currentPositionSec: e.currentPosition,
            currentDurationSec: e.duration,
            playTime: this.audioRecorderPlayer.mmssss(
              Math.floor(e.currentPosition),
            ),
            duration: this.audioRecorderPlayer.mmssss(Math.floor(e.duration)),
          });
        });
      } catch (err) {
        console.log('startPlayer error', err);
      }
    };
  
  
  
    private onStopPlay = async (): Promise<void> => {
      console.log('onStopPlay');
      this.setState({
        audioPlayPause:false
      });
      this.audioRecorderPlayer.stopPlayer();
      this.audioRecorderPlayer.removePlayBackListener();
    };
  
     modalClose = async (): Promise<void> => {
     await this.setState({
        recordSecs: 0,
        audioResult:'',
        duration: '00:00:00',
        recordTime: '00:00:00',
        audioPlayPause:false,
      });
      this.props.CloseAudionModel()
    };
    private sendAudioNote=async ():Promise<void>=>{
      console.log('data')
      console.log('hi sir',this.state.audioResult);
      let formdata = new FormData();
      formdata.append(`image`, {uri: this.state.audioResult, name: 'sound.m4a', type: 'audio/m4a'})
      formdata.append(`type`,'audio')
      const res = await fetch(`${'ApiURL'}uploadData`,
          {
            method: 'post',
            body: formdata,
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'multipart/form-data',
            },
          }
        );
     let response = await res.json();
     const newMessage = {
      _id: `${Date.now()}${this.props.data.myId}`,
      text: '',
      user: {
         _id: this.props.data.myId,
       avatar: `${this.props.data.item.photoURL}`,
      },
      image: '',
      audio: response.data,
      sentBy: this.props.data.myId,
      sentTo: this.props.data.item.uid,
      createdAt: new Date(),
      sent: true,
      file: {
        url: ''
      }
    };
  
//   firestore().collection('chatsrooms')
//     .doc(this.props.data.combinedId)
//     .collection('messages')
//     .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
//      console.log(response);
    }
  
  } 
  
  export default Page;