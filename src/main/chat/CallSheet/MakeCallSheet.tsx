// import React, {useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import COLORS from '../../../component/Colors';
// import Header from '../../../component/Header';
// import CustomInput from '../../Jobs/PostJob/CustomInput';
// import RNHTMLtoPDF from 'react-native-html-to-pdf';
// import Pdf from 'react-native-pdf';

// const {width} = Dimensions.get('window');

// const stepsData = [
//   {
//     title: '🚀 Let’s Start with Your Production Details',
//     fields: [
//       'Production Title',
//       'Producer',
//       'Director',
//       'UPM',
//       'Shoot Date',
//       'Breakfast',
//       'Lunch',
//       'Sunrise',
//       'Sunset',
//       'Weather',
//       'Humidity',
//       'Address',
//     ],
//   },
//   {
//     title: '🎭 Meet Your Cast – The Heart of the Story',
//     fields: [
//       'Cast',
//       'Character',
//       'SWHF',
//       'MU',
//       'Set',
//       'Minor',
//       'Special Instruction',
//     ],
//   },
//   {
//     title: '🎬 Meet the Crew – Masters of the Magic',
//     fields: ['Name', 'Phone', 'IN'],
//   },
// ];

// const MultiStepForm = ({setSheetOpen}) => {
//   const scrollRef = useRef<ScrollView>(null);
//   const [step, setStep] = useState(0);
//   const totalSteps = stepsData.length;

//   const goToStep = (newStep: number) => {
//     setStep(newStep);
//     scrollRef.current?.scrollTo({x: width * newStep, animated: true});
//   };

//   const generatePDF = async () => {
//     const htmlContent = `
//       <h1 style="text-align:center;">🎬 Production Sheet</h1>
//       <p><strong>Production Title:</strong> ${
//         stepsData['Production Title'] || ''
//       }</p>
//       <p><strong>Producer:</strong> ${stepsData['Producer'] || ''}</p>
//       <p><strong>Director:</strong> ${stepsData['Director'] || ''}</p>
//       <hr />
//       <p><strong>Cast:</strong> ${stepsData['Cast'] || ''}</p>
//       <p><strong>Character:</strong> ${stepsData['Character'] || ''}</p>
//       <hr />
//       <p><strong>Crew Name:</strong> ${stepsData['Name'] || ''}</p>
//       <p><strong>Phone:</strong> ${stepsData['Phone'] || ''}</p>
//     `;

//     let options = {
//       html: htmlContent,
//       fileName: 'Production_Sheet',
//       directory: 'Documents',
//     };

//     let file = await RNHTMLtoPDF.convert(options);
//     console.log('PDF created at:', file);
//     return file.filePath;
//   };

//   return (
//     <View style={styles.container}>
//       <Header name="Make Call Sheet" search modal setSheetOpen={setSheetOpen} />

//       {/* Steps */}
//       <ScrollView
//         ref={scrollRef}
//         horizontal
//         pagingEnabled
//         scrollEnabled={false}
//         showsHorizontalScrollIndicator={false}>
//         {stepsData.map((stepInfo, index) => (
//           <View style={styles.page} key={index}>
//             <Text style={styles.title}>{stepInfo.title}</Text>
//             <ScrollView showsVerticalScrollIndicator={false}>
//               {stepInfo.fields.map((field, idx) => (
//                 <CustomInput
//                   key={idx}
//                   placeholder={`Enter ${field}`}
//                   value={field}
//                   onChangeText={val => console.log(field, val)}
//                 />
//               ))}
//             </ScrollView>
//           </View>
//         ))}
//       </ScrollView>

//       {/* Swipe Indicator */}
//       <View style={styles.dotsContainer}>
//         {stepsData.map((_, i) => (
//           <LinearGradient
//             key={i}
//             style={[styles.dot, step === i && styles.activeDot]}
//             colors={COLORS.homeGradient}
//           />
//         ))}
//       </View>

//       {/* Navigation */}
//       <View style={styles.nav}>
//         {step > 0 && (
//           <GradientButton text="Back" onPress={() => goToStep(step - 1)} />
//         )}
//         {step < totalSteps - 1 ? (
//           <GradientButton text="Next" onPress={() => goToStep(step + 1)} />
//         ) : (
//           <GradientButton text="Submit" onPress={() => generatePDF()} />
//         )}
//       </View>
//     </View>
//   );
// };

// const GradientButton = ({text, onPress}) => (
//   <LinearGradient style={{borderRadius: 10}} colors={COLORS.homeGradient}>
//     <TouchableOpacity style={styles.button} onPress={onPress}>
//       <Text style={styles.btnText}>{text}</Text>
//     </TouchableOpacity>
//   </LinearGradient>
// );

// export default MultiStepForm;

// const styles = StyleSheet.create({
//   container: {flex: 1, backgroundColor: '#f9f9f9'},
//   page: {width, padding: 20, backgroundColor: '#fff'},
//   title: {fontSize: 18, fontWeight: 'bold', marginBottom: 15},
//   nav: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     backgroundColor: '#fff',
//   },
//   button: {
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   btnText: {color: '#fff', fontWeight: '600'},
//   dotsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     //paddingVertical: 5,
//     backgroundColor: '#fff',
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#bbb',
//     marginHorizontal: 4,
//   },
//   activeDot: {backgroundColor: '#4a90e2', width: 16},
// });

import {StyleSheet, Text, Dimensions, View} from 'react-native';
import React from 'react';
import Pdf from 'react-native-pdf';

const MakeCallSheet = () => {
  const source = {
    uri: 'http://samples.leanpub.com/thereactnativebook-sample.pdf',
    cache: true,
  };
  return (
    <View style={styles.container}>
      <Pdf
        source={source}
        onLoadComplete={(numberOfPages, filePath) => {
          console.log(`Number of pages: ${numberOfPages}`);
        }}
        onPageChanged={(page, numberOfPages) => {
          console.log(`Current page: ${page}`);
        }}
        onError={error => {
          console.log(error);
        }}
        onPressLink={uri => {
          console.log(`Link pressed: ${uri}`);
        }}
        style={styles.pdf}
      />
    </View>
  );
};

export default MakeCallSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 25,
  },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});
