import { Platform, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import { TextInput, TouchableOpacity } from 'react-native-gesture-handler';
import COLORS from '../../component/Colors';

const ChatInput = () => {
    const [message,setMessage]=useState<any>("");
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.inputAndMicrophone}>
            <TouchableOpacity style={styles.emoticonButton}>
               <Icons name="emoticon-outline" size={23} color={COLORS.dark} />
            </TouchableOpacity>
            <TextInput multiline placeholder='Type somthing..'
             style={styles.input}
             onChangeText={(text)=>setMessage(text)}
             />
             <TouchableOpacity style={styles.rightIconButtonStyle}>
                <Icons name="paperclip" size={23} color={COLORS.dark} />
             </TouchableOpacity>
             <TouchableOpacity style={styles.rightIconButtonStyle}>
                <Icons name="camera" size={23} color={COLORS.dark} />
             </TouchableOpacity>
        </View>
        {message?
             <TouchableOpacity style={styles.sendButton}>
                <Icons name="send" size={23} color={COLORS.white} />
             </TouchableOpacity>
         :
             <TouchableOpacity style={styles.sendButton}>
                <Icons name="microphone" size={23} color={COLORS.white} />
             </TouchableOpacity>
            }
      </View>
    </View>
  )
}

export default ChatInput

const styles = StyleSheet.create({
    container:{
        justifyContent:'center',
        backgroundColor:COLORS.white
    },
    innerContainer:{
        paddingHorizontal:10,
        marginHorizontal:10,
        justifyContent:'space-between',
        alignItems:'center',
        flexDirection:'row',
        paddingVertical:10
    },
    inputAndMicrophone:{
        flexDirection:'row',
        backgroundColor:COLORS.gray,
        flex:3,
        marginRight:10,
        paddingVertical:Platform.OS==="ios"?10:0,
        borderRadius:30,
        alignItems:'center',
        justifyContent:'space-between',
    },
    input:{
      backgroundColor:'transparent',
      paddingLeft:20,
      color:COLORS.white,
      flex: 3,
      maxHeight:100,
      alignSelf:'center',
    },
    rightIconButtonStyle:{
        justifyContent:'center',
        alignItems:'center',
        paddingRight:10,
        paddingLeft:5,
       
    },emoticonButton:{
        justifyContent:'center',
        alignItems:'center',
        paddingLeft:10,
    },
    sendButton:{
        backgroundColor:COLORS.blue,
        borderRadius:50,
        height:50,
        width:50,
        alignItems:'center',
        justifyContent:'center',
    }
})