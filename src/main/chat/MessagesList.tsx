import { StyleSheet, Text,FlatList, View } from 'react-native'
import React,{useState,useRef} from 'react'
import Message from './Message'
import COLORS from '../../component/Colors'
const MessagesList = () => {
    const [message,setMessage]=useState<any>([
        {
            user:0,
            time:'12:00',
            content:'Hey',
            readOrNot:0,
        },
        {
            user:1,
            time:'01:00',
            content:"What's up",
            readOrNot:1,
        },
        {
            user:0,
            time:'01:02',
            content:"How is it going",
            readOrNot:0,
        },
        {
            user:1,
            time:'01:09',
            content:"thins are going great",
            readOrNot:1,
        },
        {
          user:0,
          time:'01:10',
          content:"thins are going great",
        },
        {
          user:0,
          time:'01:10',
          content:"thins are going great",
          readOrNot:0,
        },
        {
          user:0,
          time:'01:10',
          content:"thins are going great",
          readOrNot:0,
        },
        {
          user:1,
          time:'01:10',
          content:"Hi sir how are you. what's going on.Hi sir how are you. what's going on.",
          readOrNot:1,
        },{
          user:0,
          time:'01:10',
          content:"thins are going great",
          readOrNot:1,
        },{
          user:1,
          time:'01:10',
          content:"thins are going great",
          readOrNot:1,
        }
        ,{
          user:1,
          time:'01:10',
          content:"thins are going great",
          readOrNot:1,
        },{
          user:1,
          time:'01:10',
          content:"thins are going great",
          readOrNot:0,
        },{
          user:1,
          time:'01:10',
          content:"thins are going great",
          readOrNot:0,
        },{
          user:1,
          time:'01:10',
          content:"thins are going great",
          readOrNot:0,
        }

       
    ])
    const user = useRef(0);
    const scrollView :any= useRef();
  return (

    <FlatList
        data={message}
        renderItem={({item})=><Message
                time={item.time} 
                isLeft={item.user!==user.current}
                message={item.content}
                readOrNot={item.readOrNot}
               />}
               keyExtractor={(item, index) => index.toString()}
      />
  
  )
}

export default MessagesList

const styles = StyleSheet.create({})