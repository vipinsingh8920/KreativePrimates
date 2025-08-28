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
import {CustomPasswordField} from '../component/TextBox/AuthTextBox';
import {showError} from '../component/showMessage';
import {ValidateEmail, PasswordValidation} from '../lib/validation';
import Loader from '../component/Loader';
import {signinUser} from '../redux/action';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {responsiveHeight} from 'react-native-responsive-dimensions';

interface LoginScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'LoginScreen'>;
}

const LoginScreen = ({navigation}: LoginScreenProps) => {
  // const [loading,setLoading]=useState<boolean>(false)
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const dispatch = useAppDispatch();
  const {loading} = useAppSelector(state => state.user);

  const signIn = async () => {
    const emailvalid = ValidateEmail(email.trim());
    const passwordvalid = PasswordValidation(password.trim());

    if (emailvalid.error) {
      showError(emailvalid.message);
      return false;
    } else if (passwordvalid.error) {
      showError(passwordvalid.message);
      return false;
    }
    try {
      const results: any = await dispatch(signinUser({email, password}));
      console.log('resulttt',results)
      if (results?.payload?.result?.status) {
        navigation.navigate('CheckCredentailsScreen');
      } else {
        showError(results?.payload?.result?.message);
      }
    } catch (error: any) {
      // setLoading(false)
      showError(error);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topImageContainer}>
        <Image
          source={require('../assets/topVector.png')}
          style={styles.topImage}
        />
      </View>
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Login</Text>
      </View>
      <View>
        <Text style={styles.signInText}>Sign in to your account</Text>
      </View>

      <View style={styles.inputContainer}>
        <FontAwesome
          name={'user'}
          size={25}
          color={COLORS.black}
          style={styles.inputIcon}
        />
        <TextInput
          value={email}
          onChangeText={email => setEmail(email)}
          placeholderTextColor={COLORS.bag10Bg}
          style={styles.textInput}
          placeholder="Enter email"
        />
      </View>

      <CustomPasswordField
        label="Enter password"
        icon={<FontAwesome name={'lock'} size={25} color={COLORS.black} />}
        value={password}
        onChangeText={password => setPassword(password)}
      />

      <TouchableOpacity onPress={() => navigation.navigate('ForgotScreen')}>
        <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => signIn()}
        style={styles.signInButtonContainer}>
        <Text style={styles.signIn}>Sign in</Text>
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
      <TouchableOpacity
        style={{marginTop: 40}}
        onPress={() => navigation.navigate('RegisterScreen')}>
        <Text style={styles.footerText}>
          Don't have an account?
          <Text style={{textDecorationLine: 'underline'}}>Create</Text>
        </Text>
      </TouchableOpacity>
      <View style={styles.leftVectorContainer}>
        <ImageBackground
          source={require('../assets/leftVector.png')}
          style={styles.leftVectorImage}
        />
      </View>
      <Loader visible={loading} />
    </SafeAreaView>
  );
};

export default LoginScreen;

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
  loginContainer: {},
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
    marginLeft: 5,
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    color: COLORS.bag10Bg,
  },
  forgotPasswordText: {
    color: COLORS.bag10Bg,
    textAlign: 'right',
    width: '90%',
    fontSize: 15,
  },
  signInButtonContainer: {
    flexDirection: 'row',
    marginTop: 40,
    width: '90%',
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
