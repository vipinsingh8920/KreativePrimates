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
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../component/RootStackParamList';
import {responsiveHeight} from 'react-native-responsive-dimensions';

interface ForgotScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'ForgotScreen'>;
}

const ForgotScreen = ({navigation}: ForgotScreenProps) => {
  const [email, setEmail] = useState<string>('');

  const SendOtp = () => {
    navigation.navigate('OtpScreen', {email: email});
  };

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
          source={require('../assets/password.png')}
        />
      </View>
      <View>
        <Text style={[styles.topText, {marginTop: 15}]}>
          Please enter your registered email ID.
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
          We will send a verification code to your registered email ID.
        </Text>
      </View>
      <View style={styles.inputContainer}>
        <FontAwesome
          name={'user'}
          size={25}
          color={COLORS.black}
          style={styles.inputIcon}
        />
        <TextInput
          placeholderTextColor={COLORS.bag10Bg}
          style={styles.textInput}
          placeholder="Email-id"
          onChangeText={val => setEmail(val)}
          value={email}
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
          onPress={() => SendOtp()}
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

export default ForgotScreen;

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
    marginHorizontal: 40,
    marginVertical: 12,
    alignItems: 'center',
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Android elevation
    elevation: 10,
    height: responsiveHeight(5),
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
});
