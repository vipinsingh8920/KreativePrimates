import {
  ScrollView,
  StyleSheet,
  View,
  Dimensions,
  Text,
  Pressable,
  Alert,
} from 'react-native';
import React,{useState} from 'react';
import COLORS from '../Colors';
import SettingComponent from '../SettingComponent';
import LabelComponent from '../LabelComponent';
import AntDesign from 'react-native-vector-icons/AntDesign'
import Feather from 'react-native-vector-icons/Feather'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import Modal from "react-native-modal";
import { TextField } from '../TextBox/AuthTextBox';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Button from '../Button';
import { AsyncRemove } from '../../lib/AsyncGetSet';

const Setting = () => {
const navigation = useNavigation()
  const SettingNavigation=(screenName:string)=>{
    navigation.navigate(`${screenName}`)
  }



  const LogoutAccount=async()=>{
   await AsyncRemove('userDetail')
    navigation.reset({
      index:0,
      routes:[{name:'AuthNavigation'}],
     })
  }

  const UserLogout=()=>{
    Alert.alert(
      'Logout',
       'Do you want to logout your account?',
      [
        {
          text: 'Yes', 
          onPress: () => LogoutAccount()
        },
        {
          text: 'No', 
          onPress: () => console.log('OK Pressed')
        },
      ],
      {cancelable: false},
    );
  } 
  const [email,setEmail]=useState<string>();
  const [accountDeleteModal,setAccountDeleteModal]=useState(false);
  
  return (
    <View style={styles.container}>
     <View style={styles.headerSec} />
     <View style={{paddingHorizontal: 14}}>
     <ScrollView contentContainerStyle={{flexGrow:1,backgroundColor:COLORS.white}}>
     <View style={{flex:1}}>
      <LabelComponent name={'Account'}/>
      <View style={{
        width:'100%',
        padding:10,
        borderRadius:4,
        backgroundColor:COLORS.lightGray}}>
       <SettingComponent 
       icon={<FontAwesome size={responsiveFontSize(2.7)} 
       name='user-o' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('MyProfileScreen')} 
       name={"My Profile"} 
       />   
       <SettingComponent 
       icon={<FontAwesome size={responsiveFontSize(2.7)} 
       name='user-o' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('EditProfileScreen')} 
       name={"Edit profile"} 
       />
       <SettingComponent 
       icon={<MaterialIcons size={responsiveFontSize(2.4)} 
       name='password' color={COLORS.black} />} 
       onPress={()=>SettingNavigation("ChangePassword")} 
       name={"Change password"} 
       />
      <SettingComponent 
       icon={<FontAwesome size={responsiveFontSize(2.4)} 
       name='bell-o' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('NotificationScreen')} 
       name={"Notification"} 
       />
       <SettingComponent 
       icon={<MaterialIcons size={responsiveFontSize(2.4)} 
       name='lock-outline' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('PrivacyAndPoliciesScreen')} 
       name={"Privacy and policies"} 
       />
      </View>
      
      <LabelComponent name={'Support & about'}/>
      <View style={{
        width:'100%',
        padding:10,
        borderRadius:4,
        backgroundColor:COLORS.lightGray}}>
       <SettingComponent 
       icon={<Feather size={responsiveFontSize(2.7)} 
       name='users' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('FriendScreen')} 
       name={"Friends"} 
       />
        <SettingComponent 
       icon={<AntDesign size={responsiveFontSize(2.7)} 
       name='questioncircleo' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('HelpAndSupportScreen')} 
       name={"Help & support"} 
       />
      <SettingComponent 
       icon={<AntDesign size={responsiveFontSize(2.4)} 
       name='exclamationcircleo' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('TermAdnConditionsScreen')} 
       name={"Terms & conditions"} 
       />
      </View>
      <LabelComponent name={'Actions'}/>
      <View style={{
        width:'100%',
        padding:10,
        borderRadius:4,
        backgroundColor:COLORS.lightGray}}>
       <SettingComponent 
       icon={<FontAwesome size={responsiveFontSize(2.7)} 
       name='flag-o' color={COLORS.black} />} 
       onPress={()=>SettingNavigation('ReportProblemScreen')} 
       name={"Report a problem"} 
       />
       <SettingComponent 
       icon={<FontAwesome size={responsiveFontSize(2.7)} 
       name='trash-o' color={COLORS.black} />} 
       onPress={()=>setAccountDeleteModal(!accountDeleteModal)} 
       name={"Delete account"} 
       />
      <SettingComponent 
       icon={<MaterialIcons size={responsiveFontSize(2.4)} 
       name='warning-amber' color={COLORS.black} />} 
       onPress={()=>UserLogout()} 
       name={"Logout"} 
       />
      </View>
      </View>
     </ScrollView>
     <Modal isVisible={accountDeleteModal}>
        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
          <View style={{backgroundColor:COLORS.white,width:responsiveWidth(85),borderRadius:10,
            height:responsiveWidth(85)
            }}>
          <Pressable  
          onPress={()=>setAccountDeleteModal(!accountDeleteModal)} 
           style={{marginTop:10,zIndex:1,
           alignItems:'flex-end',width:'100%'
           ,padding:10}}>
           <FontAwesome color={COLORS.black} size={responsiveFontSize(3)} name="close" />
          </Pressable>
          <View style={{
             height:responsiveWidth(50),
            justifyContent:'center',alignItems:'center'}}>
          <TextField label='Enter your email-id' icon={<AntDesign 
        name={"mail"} 
        size={25} 
        color={COLORS.black} 
         />} value={email} onChangeText={(email)=>setEmail(email)}  />
       
         <Button label='Submit' onPress={()=>console.log('hi')} />

          </View>
          </View>
        </View>
      </Modal>
      </View>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  container: {
    height: Dimensions.get('screen').height,
    backgroundColor: '#ffffff',
  },
  headerSec: {
    flexDirection: 'row',
    paddingVertical: 7,
    backgroundColor: COLORS.logoColor2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
  },

});
