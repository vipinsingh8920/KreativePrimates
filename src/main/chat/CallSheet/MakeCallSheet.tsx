import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import COLORS from '../../../component/Colors';
import Header from '../../../component/Header';
import CustomInput from '../../Jobs/PostJob/CustomInput';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import Pdf from 'react-native-pdf';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Button from '../../../component/Button';

const {width} = Dimensions.get('window');

const MultiStepForm = ({setSheetOpen}) => {
  const scrollRef = useRef<ScrollView>(null);
  const [step, setStep] = useState(0);
  const [pdfUrl, setPdfUrl] = useState('');
  const [showPdf, setShowPdf] = useState(false);
  const [productionTitle, setProductionTitle] = useState('');
  const [producer, setProducer] = useState('');
  const [director, setDirector] = useState('');
  const [upm, setUpm] = useState('');
  const [shootDate, setShootDate] = useState(new Date());
  const [breakfastTime, setBreakfastTime] = useState('');
  const [lunch, setLunch] = useState('');
  const [sunrise, setSunrise] = useState('');
  const [sunset, setSunset] = useState('');
  const [weather, setWeather] = useState('');
  const [huminity, setHuminity] = useState('');
  const [address, setAddress] = useState('');
  const [cast, setCast] = useState('');
  const [mu, setMu] = useState('');
  const [character, setCharacter] = useState('');
  const [swhf, setSwhf] = useState('');
  const [set, setSet] = useState('');
  const [minor, setMinor] = useState('');
  const [instruction, setInstruction] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ind, setInd] = useState('');
  const [showMore, setShowMore] = useState(false);
  const [setDesc, setSetDesc] = useState('');
  const [locationNotes, setLocationNotes] = useState('');

  const [formData, setFormData] = useState({
    productionTitle: '',
    producer: '',
    director: '',
    upm: '',
    shootDate: '',
    breakfastTime: '',
    lunch: '',
    sunrise: '',
    sunset: '',
    weather: '',
    huminity: '',
    address: '',
    cast: '',
    character: '',
    swhf: '',
    mu: '',
    set: '',
    minor: '',
    instruction: '',
    name: '',
    phone: '',
    ind: '',
  });

  const stepsData = [
    {
      title: '🚀 Let’s Start with Your Production Details',
      fields: [
        {key: 'productionTitle', placeholder: 'Production Title'},
        {key: 'producer', placeholder: 'Producer'},
        {key: 'director', placeholder: 'Director'},
        {key: 'upm', placeholder: 'UPM'},
        {key: 'shootDate', placeholder: 'Shoot Date'},
        {key: 'breakfastTime', placeholder: 'Breakfast Time'},
        {key: 'lunch', placeholder: 'Lunch Time'},
        {key: 'sunrise', placeholder: 'Sunrise'},
        {key: 'sunset', placeholder: 'Sunset'},
        {key: 'weather', placeholder: 'Weather'},
        {key: 'huminity', placeholder: 'Huminity'},
        {key: 'address', placeholder: 'Address'},
      ],
    },
    {
      title: '🎭 Meet Your Cast – The Heart of the Story',
      fields: [
        {key: 'cast', placeholder: 'Cast'},
        {key: 'character', placeholder: 'Character'},
        {key: 'swhf', placeholder: 'SWHF'},
        {key: 'mu', placeholder: 'MU'},
        {key: 'set', placeholder: 'Set'},
        {key: 'minor', placeholder: 'Minor'},
        {key: 'instruction', placeholder: 'Important Instruction'},
      ],
    },
    {
      title: '🎬 Meet the Crew – Masters of the Magic',
      fields: [
        {key: 'name', placeholder: 'Name'},
        {key: 'phone', placeholder: 'Phone'},
        {key: 'ind', placeholder: 'IN'},
      ],
    },
  ];

  const totalSteps = stepsData.length;

  const goToStep = (newStep: number) => {
    setStep(newStep);
    scrollRef.current?.scrollTo({x: width * newStep, animated: true});
  };

  const scrollViewRef = useRef(null);

  const handleScrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({animated: true});
    }, 100); // wait a tiny bit for rendering
  };
  const source = {
    uri: `${pdfUrl}`,
    cache: true,
  };

  const generatePDF = async () => {
    const noData =
      "<span style='color:gray;font-style:italic;'>No data inserted by user!</span>";
    const v = key => {
      const val = formData[key];
      if (val === null || val === undefined) return noData;
      if (typeof val === 'string' && val.trim() === '') return noData;
      return String(val);
    };

    const htmlContent = `
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          color: #333;
        }
        h1 {
          text-align: center;
          color: #2C3E50;
          margin-bottom: 30px;
          border-bottom: 3px solid #3498DB;
          padding-bottom: 10px;
        }
        h2 {
          color: #3498DB;
          margin-top: 30px;
          border-bottom: 1px solid #ccc;
          padding-bottom: 5px;
        }
        .section {
          margin-bottom: 25px;
        }
        .two-column {
          display: flex;
          justify-content: space-between;
          gap: 15px;
        }
        .column {
          width: 48%;
          background: #f9f9f9;
          border-radius: 8px;
          padding: 12px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .field {
          margin-bottom: 8px;
          display: flex;
          justify-content: space-between;
          font-size: 14px;
        }
        .label {
          font-weight: bold;
          color: #2C3E50;
        }
        .value {
          color: #555;
          text-align: right;
        }
        .highlight {
          background: #E8F4FD;
          padding: 3px 6px;
          border-radius: 4px;
        }
      </style>
    </head>
    <body>
    
      <h1>🎬 Production Sheet</h1>
    
      <!-- Two Column Basic Info & Timing -->
      <div class="two-column">
        <div class="column">
          <h2>Basic Info</h2>
          <div class="field"><span class="label">Production Title:</span><span class="value">${v(
            'productionTitle',
          )}</span></div>
          <div class="field"><span class="label">Producer:</span><span class="value">${v(
            'producer',
          )}</span></div>
          <div class="field"><span class="label">Director:</span><span class="value">${v(
            'director',
          )}</span></div>
          <div class="field"><span class="label">UPM:</span><span class="value">${v(
            'upm',
          )}</span></div>
          <div class="field"><span class="label">Shoot Date:</span><span class="value">${v(
            'shootDate',
          )}</span></div>
        </div>
        <div class="column">
          <h2>Timing & Location</h2>
          <div class="field"><span class="label">Breakfast Time:</span><span class="value">${v(
            'breakfastTime',
          )}</span></div>
          <div class="field"><span class="label">Lunch:</span><span class="value">${v(
            'lunch',
          )}</span></div>
          <div class="field"><span class="label">Sunrise:</span><span class="value">${v(
            'sunrise',
          )}</span></div>
          <div class="field"><span class="label">Sunset:</span><span class="value">${v(
            'sunset',
          )}</span></div>
          <div class="field"><span class="label">Weather:</span><span class="value">${v(
            'weather',
          )}</span></div>
          <div class="field"><span class="label">Humidity:</span><span class="value">${v(
            'huminity',
          )}</span></div>
          <div class="field"><span class="label">Address:</span><span class="value">${v(
            'address',
          )}</span></div>
        </div>
      </div>
    
      <!-- Cast & Crew -->
      <div class="section">
        <h2>Cast & Crew</h2>
        <div class="field"><span class="label">Cast:</span><span class="value">${v(
          'cast',
        )}</span></div>
        <div class="field"><span class="label">MU:</span><span class="value">${v(
          'mu',
        )}</span></div>
        <div class="field"><span class="label">Character:</span><span class="value">${v(
          'character',
        )}</span></div>
        <div class="field"><span class="label">SWHF:</span><span class="value">${v(
          'swhf',
        )}</span></div>
        <div class="field"><span class="label">Set:</span><span class="value">${v(
          'setName',
        )}</span></div>
        <div class="field"><span class="label">Minor:</span><span class="value">${v(
          'minor',
        )}</span></div>
      </div>
    
      <!-- Instructions -->
      <div class="section">
        <h2>Instructions</h2>
        <div class="field"><span class="label">Important Instructions:</span><span class="value highlight">${v(
          'instruction',
        )}</span></div>
        <div class="field"><span class="label">Set Description:</span><span class="value">${v(
          'setDesc',
        )}</span></div>
        <div class="field"><span class="label">Location Notes:</span><span class="value">${v(
          'locationNotes',
        )}</span></div>
      </div>
    
      <!-- Contact Info -->
      <div class="section">
        <h2>Contact Info</h2>
        <div class="field"><span class="label">Name:</span><span class="value">${v(
          'name',
        )}</span></div>
        <div class="field"><span class="label">Phone:</span><span class="value">${v(
          'phone',
        )}</span></div>
        <div class="field"><span class="label">IND:</span><span class="value">${v(
          'ind',
        )}</span></div>
      </div>
    
    </body>
    </html>
    `;

    const options = {
      html: htmlContent,
      fileName: 'Production_Sheet',
      directory: 'Documents',
    };

    try {
      let file = await RNHTMLtoPDF.convert(options);
      console.log('PDF created at:', file.filePath);
      setPdfUrl(file?.filePath);
      setShowPdf(true);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Header name="Make Call Sheet" search modal setSheetOpen={setSheetOpen} />

      {/* Steps */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}>
        {stepsData.map((stepInfo, index) => (
          <View style={styles.page} key={index}>
            <Text style={styles.title}>{stepInfo.title}</Text>
            <ScrollView
              //showsVerticalScrollIndicator={false}
              ref={scrollViewRef}>
              {showMore && index == '0' && (
                <View>
                  {' '}
                  <Text style={styles.setTxt}>Set and Description</Text>
                  <CustomInput
                    placeholder={`Enter Set Description...`}
                    value={setDesc}
                    onChangeText={val => setSetDesc(val)}
                    multiline
                    label="Set1"
                  />
                  <CustomInput
                    placeholder={`Enter Locatiion notes...`}
                    value={locationNotes}
                    onChangeText={val => setLocationNotes(val)}
                    multiline
                    label="Location Notes"
                  />
                </View>
              )}

              {stepInfo.fields.map((field, idx) => (
                <CustomInput
                  key={idx}
                  placeholder={`Enter ${field.placeholder}`}
                  value={formData[field.key]}
                  onChangeText={val =>
                    setFormData(prev => ({...prev, [field.key]: val}))
                  }
                />
              ))}
            </ScrollView>

            {index == '0' && (
              <View>
                <Text
                  style={{
                    alignSelf: 'flex-end',
                    fontWeight: '600',
                    fontSize: responsiveFontSize(2),
                  }}
                  onPress={() => {
                    setShowMore(true), handleScrollToBottom();
                  }}>
                  Add Set Details{' '}
                  <Text style={{fontSize: responsiveFontSize(2)}}>+</Text>
                </Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Swipe Indicator */}
      <View style={styles.dotsContainer}>
        {stepsData.map((_, i) => (
          <LinearGradient
            key={i}
            style={[styles.dot, step === i && styles.activeDot]}
            colors={COLORS.homeGradient}
          />
        ))}
      </View>

      {/* Navigation */}
      <View style={styles.nav}>
        {step > 0 && (
          <GradientButton text="Back" onPress={() => goToStep(step - 1)} />
        )}
        {step < totalSteps - 1 ? (
          <GradientButton text="Next" onPress={() => goToStep(step + 1)} />
        ) : (
          <GradientButton text="Submit" onPress={() => generatePDF()} />
        )}
      </View>

      <Modal animationType="slide" visible={showPdf}>
        <View style={{flex: 1}}>
          <View style={{height: 55}} />
          <TouchableOpacity
            onPress={() => setShowPdf(false)}
            style={{zIndex: 99999}}>
            <LinearGradient
              style={styles.closeBtn}
              colors={COLORS.homeGradient}>
              <Text style={styles.closeText}>✕</Text>
            </LinearGradient>
          </TouchableOpacity>
          <Pdf
            source={source}
            onLoadComplete={numberOfPages => {
              console.log(`number of pages: ${numberOfPages}`);
            }}
            onError={error => {
              console.log('PDF view error:', error);
            }}
            style={{
              flex: 1,
              width: Dimensions.get('window').width,
              height: Dimensions.get('window').height,
            }}
          />

          <LinearGradient style={styles.btn} colors={COLORS.homeGradient}>
            <TouchableOpacity
              style={{
                height: responsiveHeight(5),
                width: responsiveWidth(25),
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  color: COLORS.dark,
                  fontWeight: '600',
                  alignSelf: 'center',
                }}>
                Continue
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>
    </View>
  );
};

const GradientButton = ({text, onPress}) => (
  <LinearGradient style={{borderRadius: 10}} colors={COLORS.homeGradient}>
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.btnText}>{text}</Text>
    </TouchableOpacity>
  </LinearGradient>
);

export default MultiStepForm;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f9f9f9'},
  page: {width, padding: 20, backgroundColor: '#fff'},
  title: {fontSize: 18, fontWeight: 'bold', marginBottom: 15},
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {color: '#fff', fontWeight: '600'},
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    //paddingVertical: 5,
    backgroundColor: '#fff',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#bbb',
    marginHorizontal: 4,
  },
  activeDot: {backgroundColor: '#4a90e2', width: 16},
  closeBtn: {
    position: 'absolute',
    top: 17,
    right: 20,
    zIndex: 999,
    borderRadius: responsiveWidth(8) / 2,
    height: responsiveWidth(8),
    width: responsiveWidth(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  btn: {
    height: responsiveHeight(5),
    width: responsiveWidth(25),
    right: responsiveWidth(5),
    alignSelf: 'flex-end',
    borderRadius: responsiveWidth(2),
    marginBottom: responsiveHeight(3),
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  setTxt: {
    alignSelf: 'center',
    fontWeight: '600',
    //marginBottom: 5,
    fontSize: responsiveFontSize(2),
  },
});
