import { StyleSheet, Text, View } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack'; 
import React from 'react'
import HomeScreen from '../main/HomeScreen';
import SearchScreen from '../main/search/SearchScreen';
import { RootStackParamList } from '../component/RootStackParamList';
import EditProfileScreen from '../main/EditProfileScreen';
import ChangePassword from '../main/ChangePassword';
import NotificationScreen from '../main/notification/NotificationScreen';
import PrivacyAndPoliciesScreen from '../main/PrivacyAndPoliciesScreen';
import MyProfileScreen from '../main/profile/MyProfileScreen';
import FriendScreen from '../main/FriendScreen';
import HelpAndSupportScreen from '../main/HelpAndSupportScreen';
import TermAdnConditionsScreen from '../main/TermAdnConditionsScreen';
import ReportProblemScreen from '../main/ReportProblemScreen';
import SettingScreen from '../main/SettingScreen';
import ChatScreen from '../main/chat/ChatScreen';
import PostUpload from '../component/PostUpload';
import DrawerNavigationScreen from '../main/DrawerScreen/DrawerNavigationScreen';
import CommentScreen from '../main/Comment/CommentScreen';
import Swipe from '../main/Swipe/Swipe';
import ReelsScreen from '../main/ReelsScreen';
import CreateGroup from '../main/chat/CreateGroup';
import GroupDetail from '../main/chat/GroupDetail';
import EditGroup from '../main/chat/EditGroup';
import BottomNav from './BottomTabNavigation/BottomNav';
import JobDetails from '../main/Jobs/ViewJob/JobDetails';
import AllJobs from '../main/Jobs/ViewJob/AllJobs';
import TotalApplicants from '../main/Jobs/TotalApplicants.tsx/TotalApplicants';
// import FriendProfile from '../main/FriendProfile/FriendProfile';

const NativeStack = createStackNavigator<RootStackParamList>();

const MainNavigation = () => {
  return (
    <NativeStack.Navigator 
        screenOptions={{
            headerShown:false
        }}
        >
     {/* <NativeStack.Screen name="DrawerNavigationScreen" component={DrawerNavigationScreen} /> */}
     <NativeStack.Screen name="DrawerNavigationScreen" component={BottomNav} />
     <NativeStack.Screen name="SettingScreen" component={SettingScreen} />
     <NativeStack.Screen name="MyProfileScreen" component={MyProfileScreen} />
     <NativeStack.Screen name="SearchScreen" component={Swipe} />
     <NativeStack.Screen name="EditProfileScreen" component={EditProfileScreen} />
     <NativeStack.Screen name="ChangePassword" component={ChangePassword} />
     <NativeStack.Screen name="NotificationScreen" component={NotificationScreen} />
     <NativeStack.Screen name="PrivacyAndPoliciesScreen" component={PrivacyAndPoliciesScreen} />
     <NativeStack.Screen name="FriendScreen" component={FriendScreen} />
     <NativeStack.Screen name="HelpAndSupportScreen" component={HelpAndSupportScreen} />
     <NativeStack.Screen name="TermAdnConditionsScreen" component={TermAdnConditionsScreen} />
     <NativeStack.Screen name="ReportProblemScreen" component={ReportProblemScreen} />
     <NativeStack.Screen name="ChatScreen" component={ChatScreen} />
     <NativeStack.Screen name="PostUpload" component={PostUpload} />
     <NativeStack.Screen name="CommentScreen" component={CommentScreen} />
     <NativeStack.Screen name="ReelsScreen" component={ReelsScreen} />
     <NativeStack.Screen name="CreateGroup" component={CreateGroup} />
     <NativeStack.Screen name="GroupDetail" component={GroupDetail} />
     <NativeStack.Screen name="EditGroup" component={EditGroup} />
     <NativeStack.Screen name="JobDetails" component={JobDetails} />
     <NativeStack.Screen name="AllJobs" component={AllJobs} />
     <NativeStack.Screen name="TotalApplicants" component={TotalApplicants} />

     {/* <NativeStack.Screen name="FriendProfile" component={FriendProfile} /> */}


    </NativeStack.Navigator>        
  )
}

export default MainNavigation

const styles = StyleSheet.create({})