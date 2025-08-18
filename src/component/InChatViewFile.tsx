import React, { FC } from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
} from 'react-native';
import Pdf from 'react-native-pdf';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import AntDesign from "react-native-vector-icons/AntDesign"
import COLORS from './Colors';
import Video from 'react-native-video';

type InChatViewFileProps={
    visible:boolean,
    onClose?:(e:void)=>void,
    filePath:string
}

const InChatViewFile:FC<InChatViewFileProps>=({visible, onClose,filePath})=> {
  var parts = filePath.split('/');
  var fileType = parts.pop().split('.').pop();  // handle potential trailing slash
   //console.log("hello 12",fileType,filePath);
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
      style={{height: 600}}
    >
      <View style={{padding: 20}}>
        {fileType !='pdf'? 
         <Image resizeMode='contain' source={{uri: filePath}} style={{height: responsiveHeight(80), width: responsiveWidth(80),padding:6,borderRadius:10}} />:
         <Pdf trustAllCerts={false} source={{uri: filePath,cache: true,}} style={{flexGrow:1,height: responsiveHeight(90), width:responsiveWidth(90)}} />}
         <TouchableOpacity onPress={onClose} style={styles.buttonCancel}>
          <AntDesign name="closecircle" color={COLORS.black} size={responsiveFontSize(3.5)} />
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
export default InChatViewFile;
const styles = StyleSheet.create({
  buttonCancel: {
    width: 40,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    borderColor: 'black',
    left: 13,
    top: 20,
  },
  textBtn: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
});