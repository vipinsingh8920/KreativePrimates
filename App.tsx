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



// import Pdf from 'react-native-pdf';
// import { Dimensions } from 'react-native';

// const PdfPreview = () => {
//   const source = { uri: 'https://www.aeee.in/wp-content/uploads/2020/08/Sample-pdf.pdf', cache: true }; // Replace with your PDF URI or local file path

//   return (
//     <Pdf
//       source={source}
//       onLoadComplete={(numberOfPages, filePath) => {
//         console.log(`number of pages: ${numberOfPages}`);
//       }}
//       onPageChanged={(page, numberOfPages) => {
//         console.log(`current page: ${page}`);
//       }}
//       onError={(error) => {
//         console.log(error);
//       }}
//       onPressLink={(uri) => {
//         console.log(`Link pressed: ${uri}`);
//       }}
//       style={{ flex: 1, width: Dimensions.get('window').width, height: Dimensions.get('window').height }}
//     />
//   );
// };

// export default PdfPreview;