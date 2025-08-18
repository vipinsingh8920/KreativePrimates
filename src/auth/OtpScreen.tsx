import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import React, {useState} from 'react';
import COLORS from '../component/Colors';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../component/RootStackParamList';
import OTPTextInput from 'react-native-otp-textinput';
import {useRoute} from '@react-navigation/native';

interface OtpScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'OtpScreen'>;
}

const OtpScreen = ({navigation}: OtpScreenProps) => {
  const route = useRoute();

  const OtpConfirm = () => {
    navigation.navigate('NewPasswordScreen');
  };

  const [otpTxt, setOtpTxt] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topImageContainer}>
        <Image
          source={require('../assets/topVector.png')}
          style={styles.topImage}
        />
      </View>
      <View style={styles.imageContainer}>
        <Image
          style={{width: 150, height: 150}}
          source={require('../assets/password2.png')}
        />
      </View>
      <View>
        <Text style={[styles.topText, {marginTop: 15}]}>
          Please enter the 4 digit code sent to
        </Text>
        <Text
          style={[
            styles.topText,
            {
              width: '80%',
              color: COLORS.bag10Bg,
              fontSize: 15,
              fontWeight: '400',
              marginBottom: 15,
            },
          ]}>
          {route?.params?.email ? route?.params?.email : 'kulwant101@gmail.com'}
        </Text>
      </View>
      <View style={{marginHorizontal: 60}}>
        <OTPTextInput
          textInputStyle={{
            backgroundColor: COLORS.white,
            borderColor: COLORS.white,
            borderWidth: 1,
            borderRadius: 60,
            borderBottomWidth: 1,
            elevation: 10,
          }}
          inputCount={4}
        />
      </View>
      <View
        style={{
          zIndex: 1,
          flexDirection: 'row',
          marginTop: 30,
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: 20,
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign
            name={'arrowleft'}
            size={30}
            color={COLORS.black}
            style={styles.inputIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => OtpConfirm()}
          style={styles.signInButtonContainer}>
          <Text style={styles.signIn}>Next</Text>
          <LinearGradient
            colors={COLORS.gradientColor}
            style={styles.linearGradient}>
            <AntDesign
              name={'arrowright'}
              size={24}
              color={COLORS.white}
              style={styles.inputIcon}
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <View style={styles.leftVectorContainer}>
        <ImageBackground
          source={require('../assets/leftVector.png')}
          style={styles.leftVectorImage}
        />
      </View>
    </SafeAreaView>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    flex: 1,
    position: 'relative',
  },
  topImageContainer: {},
  topImage: {
    width: '100%',
    height: 130,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    textAlign: 'center',
    fontSize: 70,
    fontWeight: '500',
    color: COLORS.black,
  },
  signInText: {
    textAlign: 'center',
    fontSize: 18,
    color: COLORS.bag10Bg,
    marginBottom: 30,
  },
  inputContainer: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    borderRadius: 20,
    marginHorizontal: 30,
    elevation: 10,
    marginVertical: 20,
    alignItems: 'center',
  },
  inputIcon: {
    marginLeft: 15,
    marginRight: 5,
  },
  textInput: {
    flex: 1,
    color: COLORS.bag10Bg,
  },
  topText: {
    marginHorizontal: 32,
    color: COLORS.black,
    fontWeight: '500',
    textAlign: 'left',
    width: '90%',
    fontSize: 16,
  },
  signInButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  signIn: {
    color: COLORS.black,
    fontSize: 25,
    fontWeight: 'bold',
  },
  linearGradient: {
    height: 34,
    width: 56,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  footerText: {
    color: COLORS.bag10Bg,
    textAlign: 'center',
    fontSize: 15,
    marginTop: 120,
  },
  leftVectorContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  leftVectorImage: {
    height: 350,
    width: 180,
  },
  underlineStyleBase: {
    width: 40,
    height: 45,
    borderWidth: 1,
    color: COLORS.black,
    fontWeight: 'bold',
  },
  underlineStyleHighLighted: {
    borderColor: COLORS.black,
  },
});
