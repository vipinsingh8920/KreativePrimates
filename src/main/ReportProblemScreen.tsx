import { StyleSheet, ScrollView, View } from 'react-native'
import React,{useState} from 'react'
import Header from '../component/Header'
import {TextArea, TextField } from '../component/TextBox/AuthTextBox'
import COLORS from '../component/Colors'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Button from '../component/Button'
import { LengthWithRequired, RequiredField, ValidateEmail } from '../lib/validation'
import { showError, showSuccess } from '../component/showMessage'
import { postData } from '../lib/axios'
import Loader from '../component/Loader'

const ReportProblemScreen = () => {
  const[isloading,setIsLoading]=useState<boolean>(false);
  const[fullName,setFullNameName]=useState<string>('');
  const[email,setEmail]=useState<string>('');
  const[phone,setPhone]=useState<string>('');
  const[message,setMessage]=useState<string>('');

  const submit=async()=>{
    const fullNamevalid = RequiredField('Full name',fullName.trim())
    const emailvalid = ValidateEmail(email.trim())
    const phoneValid = LengthWithRequired(phone.trim(),'Mobile number',5)
    const messagevalid = RequiredField('Message',message.trim())
    if(fullNamevalid.error){
      showError(fullNamevalid.message)
      return false;
    }
    else if(emailvalid.error){
      showError(emailvalid.message)
      return false;
    }
    else if(phoneValid.error){
      showError(phoneValid.message) 
      return false;
    }
    else if(messagevalid.error){
      showError(messagevalid.message)
      return false;
    }
    try {
        setIsLoading(true)
        const results = await postData('report-problem',{fullName,email,phone,message})
        if(results.status){
          setFullNameName("")
          setEmail("")
          setMessage("")
          setPhone("")
          showSuccess(results.message)
        }
        else{
          showError(results.message)
        }
        setIsLoading(false)
    } catch (error) {
      
    }
  }

  return (
    <ScrollView contentContainerStyle={{backgroundColor: '#fff',flexGrow:1}}>
      <Header name={"Report a problem"}/>
      <View style={styles.helpContainer}>
      <TextField label='Enter full name' icon={<FontAwesome 
      name={"user"} 
      size={25} 
      color={COLORS.black} 
      />} value={fullName} onChangeText={(fullname)=>setFullNameName(fullname)}  />

      <TextField label='Enter email-id' icon={<AntDesign 
        name={"mail"} 
        size={20} 
        color={COLORS.black} 
        />} value={email} onChangeText={(email)=>setEmail(email)}  />


      <TextField 
        label='Enter mobile no.' icon={<FontAwesome 
        name={"mobile"} 
        size={25} 
        color={COLORS.black} 
         />} 
         value={phone} onChangeText={(phone)=>setPhone(phone)}  />

      <TextArea label='Enter your problem.' 
              value={message} onChangeText={(message)=>setMessage(message)}  />
      <View style={{width:'85%',marginTop:20}}>
      <Button label='Submit' onPress={()=>submit()} />
      </View>
      </View>  
      <Loader visible={isloading} />
    </ScrollView>
  )
}

export default ReportProblemScreen

const styles = StyleSheet.create({  
  helpContainer:{
  padding: 20,
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  }
})
