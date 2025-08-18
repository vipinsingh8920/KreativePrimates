import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import SplashScreen from 'react-native-splash-screen'
import { requestUserPermission,notificationListener } from './src/component/notification/NotificationMessage'
import { NavigationContainer } from '@react-navigation/native';
import FlashMessage from "react-native-flash-message";
import RootNavigation from './src/navigation/RootNavigation';
import { reduxStore } from './src/redux/store';
import { Provider } from 'react-redux';
const App = () => {
  useEffect(() => {
    requestUserPermission()
    notificationListener();
  },[])

  useEffect(()=>{
    SplashScreen.hide();
  },[])
  return (
   <Provider store={reduxStore}> 
     <NavigationContainer>
      <RootNavigation/>
        <FlashMessage
          position="top"
          duration={8000}
        />
      </NavigationContainer>
   </Provider>
  )
}

export default App

const styles = StyleSheet.create({})



// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const App = () => {
//   return (
//     <View style={{flex:1,backgroundColor:"red"}}>
//       <Text>App</Text>
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({})