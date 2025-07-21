
import auth from "@react-native-firebase/auth";
import firestore from '@react-native-firebase/firestore';
import { Bubble, GiftedChat, InputToolbar, Send,Composer, Actions } from "react-native-gifted-chat";

export const userSignUp = async(data:any)=>{
    const chatCheck = await firestore()
    .collection('users')
    .where('email','==',data.email)
    .get();
    if (chatCheck.docs.length==0) {
      try{
        console.log(data.email,data.password);
        const userCredentials = await auth().createUserWithEmailAndPassword(data.email,data.password);
      
        await firestore()
        .collection('users')
        .doc(userCredentials.user.uid)
        .set(data)
        
        }
        catch(error:any){
          console.log(error.code);
        }
    }
    else{
      console.log('data exists');
    }
}

export const UserDetailAfterLogin = async(data:any)=>{
  const userCredentials = await auth().signInWithEmailAndPassword(data.email,data.password);
  console.log(userCredentials);
  const chatrooms = await firestore().collection('users').doc(await userCredentials.user.uid);
  const chatCheck = await chatrooms.get(); 
  const userDetail:any =  chatCheck.data();  
  const firebaseData = {
           firebaseUserId:await userCredentials.user.uid,
            email: userDetail.email,
            mobile: userDetail.mobile,
            name:userDetail.name, 
  } 
  return firebaseData; 
  }
  export const profileUpdateData = async(data:any)=>{
    const chatrooms = firestore().collection('users').doc(data);
    const chatCheck = await chatrooms.get(); 
    const userDetail:any =  chatCheck.data();  
    const firebaseData = {
             firebaseUserId:await data,
              email: userDetail.email,
              mobile: userDetail.mobile,
              name:userDetail.name, 
    } 
    return firebaseData;
    }

  export const giftedChatMessage=async(
    text:string,
    auth_user_id:string,
    auth_user_name:string,
    auth_user_image:string,
    fileUrl:string,
    type:string,
    sendToId:string,
    setFileUrl:(e:any)=>void,
    setImagePath:(e:any)=>void,
    setIsAttachImage:(e:any)=>void,
    setMessages:(e:any)=>void,
    conversion_id:string,
    setIsAttachFile:(e:any)=>void,
    setFilePath:(e:any)=>void,
  )=>{
    
    const newMessage:any = {
      _id: `${Date.now()}${auth_user_id}`,
      text: text,
      user: {
         _id: auth_user_id,
         name: auth_user_name,
         avatar: `${auth_user_image}`,
      },
      image: type=='image'?fileUrl:"",
      video: '',
      audio: '',
      sentBy: auth_user_id,
      sentTo: sendToId,
      createdAt: new Date(),
      sent: true,
      file: { 
        url: type=="file"?fileUrl:""
      }
    };
    console.log(newMessage);

    setFileUrl('')
    setImagePath('')
    setIsAttachImage(false);
    setIsAttachFile(false);
    setFilePath('');
    setMessages((previousMessages:any) => GiftedChat.append(previousMessages, newMessage))

   await firestore().collection('chatsrooms')
    .doc(conversion_id)
    .collection('messages')
    .add({ ...newMessage, createdAt: firestore.FieldValue.serverTimestamp() })
  }  

  export const sendFriendRequest=()=>{

  }