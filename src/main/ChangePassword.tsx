import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Header from '../component/Header'
import { CustomPasswordField } from '../component/TextBox/AuthTextBox'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import COLORS from '../component/Colors'
import Button from '../component/Button'
import { ConfirmPassword, PasswordValidation, RequiredField } from '../lib/validation'
import { showError, showSuccess } from '../component/showMessage'
import Loader from '../component/Loader'
import { postData } from '../lib/axios'

const ChangePassword = () => {
  const[currentPassword,setCurrentPassword]=useState<string>('');
  const[password,setPassword]=useState<string>('');
  const[confirm_password,setConfirm_password]=useState<string>('');
  const [loading,setLoading]=useState<boolean>(false)

  const UpdatePassword=async()=>{
    const currentvalid = RequiredField('Current password',currentPassword.trim())
    const passwordvalid = PasswordValidation(password.trim())
    const ConfirmPasswordvalid = ConfirmPassword(password,confirm_password);
    if(currentvalid.error){
      showError(currentvalid.message)
      return false;
    } 
    else if(passwordvalid.error){
      showError(passwordvalid.message)
      return false;
    }
      else if(ConfirmPasswordvalid.error){
      showError(ConfirmPasswordvalid.message)
      return false;
    }
    try {
       setLoading(true)

       const bodyData={
        current_password:currentPassword,
        password:password,
        password_confirmation:confirm_password
      }
      const resultData= await postData('auth/change-password',bodyData);
       if(resultData.status){
        setCurrentPassword('');
        setPassword('');
        setConfirm_password('');
       showSuccess(resultData.message)
       }else{
        showError(resultData.message)
       }
       setLoading(false)
    } catch (error) {
      console.warn(error)
    }

  }

  return (
    <View>
      <Header name={"Change password"}/>

      <View style={styles.imageContainer}>
         <Image style={{width:150,height:150}} source={require('../assets/password.png')}  />
      </View>

      <CustomPasswordField label='Enter current password' icon={ <FontAwesome 
        name={"lock"} 
        size={25} 
        color={COLORS.black} 
         />} value={currentPassword} onChangeText={(currentPassword)=>setCurrentPassword(currentPassword)} />
      

      <CustomPasswordField label='Enter password' icon={ <FontAwesome 
        name={"lock"} 
        size={25} 
        color={COLORS.black} 
         />} value={password} onChangeText={(password)=>setPassword(password)} />
      
      <CustomPasswordField label='Enter confirm password' icon={ <FontAwesome 
        name={"lock"} 
        size={25} 
        color={COLORS.black} 
         />} value={confirm_password} onChangeText={(confirm_password)=>setConfirm_password(confirm_password)} />
    
        <View style={{marginHorizontal:44,marginTop:20}}>
         <Button label='Change' onPress={()=>UpdatePassword()} />
         </View>  
         <Loader visible={loading} />
    </View>
  )
}

export default ChangePassword

const styles = StyleSheet.create({  
  imageContainer:{
    marginTop:17,
    justifyContent:'center',
    alignItems:'center'
  },
})