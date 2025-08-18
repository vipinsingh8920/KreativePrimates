import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import COLORS from '../../component/Colors'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
type MessageProps={
    time:string,
    isLeft:boolean,
    message:any,
    readOrNot:boolean
}
const Message:FC<MessageProps> = ({time,isLeft,message,readOrNot}) => {
    const isOnLeft = (type:string)=>{
        if(isLeft && type==="messageContainer"){
        return{
            alignSelf:'flex-start',
            backgroundColor:"#f0f0f0",
            borderTopLeftRadius:0,
        }
        }else if(isLeft && type==="message"){
            return{
               color:'#000'
            }
        }else if(isLeft && type==="time"){
            return{
                color:'darkgray'
             }
        }
        else{
            return{
                borderTopRightRadius:0
            }
        }
    }
  return (
    <View  style={styles.container}>
       <View style={[styles.messageContainer,isOnLeft('messageContainer')]}>
            <View style={styles.messageView}>
              <Text style={[styles.message,isOnLeft('message')]}>{message}</Text>
            </View>
            <View style={styles.timeView}>
            <MaterialCommunityIcons name="clock-time-three-outline" color={COLORS.gray} size={responsiveFontSize(1.5)} style={{marginRight:2}} />
              <Text style={[styles.time,isOnLeft('time')]}>{time}</Text>
              <MaterialCommunityIcons name="check-all" color={readOrNot?COLORS.green:COLORS.gray} size={responsiveFontSize(2)} style={{marginLeft:4}} />
            </View>
       </View>
    </View>
  )
}

export default Message

const styles = StyleSheet.create({
    container:{
        paddingVertical:10,
        marginVertical:5,
    },
    messageContainer:{
        backgroundColor:COLORS.blue,
        maxWidth:'80%',
        alignSelf:'flex-end',
        flexDirection:'column',
        borderRadius:15,
        paddingHorizontal:10,
        marginHorizontal:10,
        paddingTop:5,
        paddingBottom:10,
    },
    messageView:{
        maxWidth:'80%',
    },
    timeView:{
        marginTop:2,
        alignItems:'center',
        flexDirection:'row',
        justifyContent:'flex-end',
        paddingLeft:10,
    },
    message:{
        color:COLORS.white,
        alignSelf:'flex-start',
        fontSize:15,
    },
    time:{
        color:COLORS.gray,
        alignSelf:'flex-end',
        fontSize:responsiveFontSize(1.5),
    }
})