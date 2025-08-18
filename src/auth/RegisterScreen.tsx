// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   TextInput,
//   ImageBackground,
//   TouchableOpacity,
//   SafeAreaView,
//   ScrollView,
// } from 'react-native';
// import React, {useState, useEffect} from 'react';
// import COLORS from '../component/Colors';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import LinearGradient from 'react-native-linear-gradient';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import {
//   CustomPasswordField,
//   CustomTextField,
//   SelectOption,
// } from '../component/TextBox/AuthTextBox';
// import {StackNavigationProp} from '@react-navigation/stack';
// import {RootStackParamList} from '../component/RootStackParamList';
// import {showError, showSuccess} from '../component/showMessage';
// import {getData, SignUpUser} from '../lib/axios';
// import {
//   ValidateEmail,
//   PasswordValidation,
//   RequiredField,
//   LengthWithRequired,
//   ConfirmPassword,
// } from '../lib/validation';
// import Loader from '../component/Loader';
// import Dropdown from '../component/TextBox/Dropdown';

// interface RegisterScreenProps {
//   navigation: StackNavigationProp<RootStackParamList, 'RegisterScreen'>;
// }

// const RegisterScreen = ({navigation}: RegisterScreenProps) => {
//   const [loading, setLoading] = useState<boolean>(false);
//   const [fullName, setFullName] = useState<string>('');
//   const [email, setEmail] = useState<string>('');
//   const [mobile, setMobile] = useState<string>('');
//   const [password, setPassword] = useState<string>('');
//   const [confirm_password, setConfirm_password] = useState<string>('');
//   const [title, setTitle] = useState<string>('');
//   const [showTitle, setShowTitle] = useState<string>('');
//   //sub title
//   const [DepartmentItems, setDepartmentItems] = useState([]);
//   const [department, setDepartment] = useState<any>();
//   const [showDepartMent, setshowDepartMent] = useState<string>('');
//   //sub title

//   const [titleData, setTitleData] = useState<any>([]);

//   const signUp = async () => {
//     const fullNameValid = RequiredField('Fullname', fullName.trim());
//     const emailvalid = ValidateEmail(email.trim());
//     const mobileValid = LengthWithRequired(mobile.trim(), 'Mobile number', 5);
//     const passwordvalid = PasswordValidation(password.trim());
//     const ConfirmPasswordvalid = ConfirmPassword(password, confirm_password);

//     if (fullNameValid.error) {
//       showError(fullNameValid.message);
//       return false;
//     } else if (emailvalid.error) {
//       showError(emailvalid.message);
//       return false;
//     } else if (mobileValid.error) {
//       showError(mobileValid.message);
//       return false;
//     } else if (passwordvalid.error) {
//       showError(passwordvalid.message);
//       return false;
//     } else if (ConfirmPasswordvalid.error) {
//       showError(ConfirmPasswordvalid.message);
//       return false;
//     }
//     try {
//       setLoading(true);
//       const result = await SignUpUser('auth/register', {
//         name: fullName,
//         title,
//         department,
//         email,
//         mobile,
//         password,
//         password_confirmation: confirm_password,
//         showTitle,
//         showDepartment: showDepartMent,
//       });

//       if (result.status) {
//         setLoading(false);
//         showSuccess(result.message);
//         navigation.navigate('LoginScreen');
//       } else {
//         setLoading(false);
//         showError(result.message);
//         return false;
//       }
//     } catch (error: any) {
//       setLoading(false);
//       showError(error);
//     }

//     //navigation.navigate('MainNavigation');
//   };

//   async function getUserTitle() {
//     const getUserTitle = await getData('user-title');
//     setTitleData(getUserTitle.data);
//   }
//   useEffect(() => {
//     getUserTitle();
//   }, []);
//   async function getSubUSerData(data: any) {
//     const getsubTitle = await getData(`sub-title?id=${data}`);
//     setDepartmentItems(getsubTitle.data);
//   }
//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView style={{zIndex: 1}}>
//         <View style={styles.topImageContainer}>
//           <Image
//             source={require('../assets/topVector.png')}
//             style={styles.topImage}
//           />
//         </View>

//         <View>
//           <Text style={styles.createAccountText}>Create account</Text>
//         </View>
//         <CustomTextField
//           label="Enter full name"
//           icon={<FontAwesome name={'user'} size={25} color={COLORS.black} />}
//           value={fullName}
//           onChangeText={fullname => setFullName(fullname)}
//         />
//         <View style={{width: '100%', alignItems: 'center'}}>
//           <View style={{width: '90%'}}>
//             <Dropdown
//               showValue={''}
//               placeholderText={'Select title.'}
//               jsonData={titleData}
//               SendValue={e => setTitle(e)}
//               SetValue={setShowTitle}
//               getsubData={e => getSubUSerData(e)}
//               sub="yes"
//               borderRadius={20}
//             />
//             <Dropdown
//               showValue={showDepartMent}
//               placeholderText={'Select department.'}
//               jsonData={DepartmentItems}
//               SendValue={e => setDepartment(e)}
//               SetValue={setshowDepartMent}
//               getsubData={e => getSubUSerData(e)}
//               borderRadius={20}
//             />
//           </View>
//         </View>
//         <CustomTextField
//           label="Enter email-id"
//           icon={<AntDesign name={'mail'} size={20} color={COLORS.black} />}
//           value={email}
//           onChangeText={email => setEmail(email)}
//         />

//         <CustomTextField
//           label="Enter mobile no."
//           icon={<FontAwesome name={'mobile'} size={25} color={COLORS.black} />}
//           value={mobile}
//           onChangeText={mobile => setMobile(mobile)}
//         />

//         <CustomPasswordField
//           label="Enter password"
//           icon={<FontAwesome name={'lock'} size={25} color={COLORS.black} />}
//           value={password}
//           onChangeText={password => setPassword(password)}
//         />

//         <CustomPasswordField
//           label="Enter confirm password"
//           icon={<FontAwesome name={'lock'} size={25} color={COLORS.black} />}
//           value={confirm_password}
//           onChangeText={confirm_password =>
//             setConfirm_password(confirm_password)
//           }
//         />

//         <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
//           <Text style={styles.forgotPasswordText}>
//             You already have an account please{' '}
//             <Text style={{textDecorationLine: 'underline'}}> Sign in.</Text>
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={() => signUp()}
//           style={styles.signInButtonContainer}>
//           <Text style={styles.signIn}>Create</Text>
//           <LinearGradient
//             colors={COLORS.gradientColor}
//             style={styles.linearGradient}>
//             <AntDesign
//               name={'arrowright'}
//               size={24}
//               color={COLORS.white}
//               style={styles.inputIcon}
//             />
//           </LinearGradient>
//         </TouchableOpacity>
//         {/*     
//         <Text style={styles.footerText}>
//           Or Create account using social media
//         </Text>
//         <View style={styles.socialMedia}>
//           <View style={styles.socialIconContainer}>
//              <AntDesign name={"google"}
//                size={40}
//                color={COLORS.red} 
//                style={styles.socialIcon} 
//                />
//                </View>
//          <View style={styles.socialIconContainer}>     
//           <FontAwesome name={"facebook-f"}
//            size={40}
//           color={COLORS.blue} 
//           style={styles.socialIcon} 
//           />
//            </View>
//           </View> */}
//       </ScrollView>
//       <View style={styles.leftVectorContainer}>
//         <ImageBackground
//           source={require('../assets/leftVector.png')}
//           style={styles.leftVectorImage}
//         />
//       </View>
//       <Loader visible={loading} />
//     </SafeAreaView>
//   );
// };

// export default RegisterScreen;

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: COLORS.white,
//     flex: 1,
//     position: 'relative',
//   },
//   topImageContainer: {},
//   topImage: {
//     width: '100%',
//     height: 100,
//   },
//   createAccountText: {
//     textAlign: 'center',
//     fontSize: 30,
//     fontWeight: '400',
//     color: COLORS.bag10Bg,
//     marginBottom: 20,
//   },
//   inputContainer: {
//     backgroundColor: COLORS.white,
//     flexDirection: 'row',
//     borderRadius: 20,
//     marginHorizontal: 40,
//     elevation: 10,
//     marginVertical: 20,
//     alignItems: 'center',
//   },

//   textInput: {
//     flex: 1,
//     color: COLORS.bag10Bg,
//   },
//   forgotPasswordText: {
//     color: COLORS.bag10Bg,
//     textAlign: 'right',
//     width: '90%',
//     fontSize: 15,
//   },
//   signInButtonContainer: {
//     flexDirection: 'row',
//     width: '90%',
//     marginTop: 10,
//     justifyContent: 'flex-end',
//   },
//   signIn: {
//     color: COLORS.black,
//     fontSize: 25,
//     fontWeight: 'bold',
//   },
//   linearGradient: {
//     height: 34,
//     width: 56,
//     borderRadius: 17,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginHorizontal: 10,
//   },
//   footerText: {
//     color: COLORS.bag10Bg,
//     textAlign: 'center',
//     fontSize: 16,
//     marginTop: 7,
//   },
//   leftVectorContainer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//   },
//   leftVectorImage: {
//     height: 350,
//     width: 180,
//   },
//   inputIcon: {
//     marginLeft: 15,
//     marginRight: 5,
//   },
//   socialMedia: {
//     display: 'flex',
//     flexDirection: 'row',
//     justifyContent: 'center',
//   },
//   socialIconContainer: {
//     backgroundColor: COLORS.white,
//     elevation: 5,
//     margin: 10,
//     width: 70,
//     height: 70,
//     borderRadius: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   socialIcon: {},
// });







import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,

} from 'react-native';
import React, {useState, useEffect} from 'react';
import COLORS from '../component/Colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  CustomPasswordField,
  CustomTextField,
  SelectOption,
} from '../component/TextBox/AuthTextBox';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../component/RootStackParamList';
import {showError, showSuccess} from '../component/showMessage';
import {getData, SignUpUser} from '../lib/axios';
import {
  ValidateEmail,
  PasswordValidation,
  RequiredField,
  LengthWithRequired,
  ConfirmPassword,
} from '../lib/validation';
import Loader from '../component/Loader';
import Dropdown from '../component/TextBox/Dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface RegisterScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'RegisterScreen'>;
}

const RegisterScreen = ({navigation}: RegisterScreenProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [mobile, setMobile] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirm_password, setConfirm_password] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [showTitle, setShowTitle] = useState<string>('');
  //sub title
  const [DepartmentItems, setDepartmentItems] = useState([]);
  const [department, setDepartment] = useState<any>();
  const [showDepartMent, setshowDepartMent] = useState<string>('');
  //sub title

  const [titleData, setTitleData] = useState<any>([]);

  const signUp = async () => {
    const fullNameValid = RequiredField('Fullname', fullName.trim());
    const emailvalid = ValidateEmail(email.trim());
    const mobileValid = LengthWithRequired(mobile.trim(), 'Mobile number', 5);
    const passwordvalid = PasswordValidation(password.trim());
    const ConfirmPasswordvalid = ConfirmPassword(password, confirm_password);

    if (fullNameValid.error) {
      showError(fullNameValid.message);
      return false;
    } else if (emailvalid.error) {
      showError(emailvalid.message);
      return false;
    } else if (mobileValid.error) {
      showError(mobileValid.message);
      return false;
    } else if (passwordvalid.error) {
      showError(passwordvalid.message);
      return false;
    } else if (ConfirmPasswordvalid.error) {
      showError(ConfirmPasswordvalid.message);
      return false;
    }
    try {
      setLoading(true);
      const result = await SignUpUser('auth/register', {
        name: fullName,
        title,
        department,
        email,
        mobile,
        password,
        password_confirmation: confirm_password,
        showTitle,
        showDepartment: showDepartMent,
      });

      if (result.status) {
        setLoading(false);
        showSuccess(result.message);
        navigation.navigate('LoginScreen');
      } else {
        setLoading(false);
        showError(result.message);
        return false;
      }
    } catch (error: any) {
      setLoading(false);
      showError(error);
    }

    //navigation.navigate('MainNavigation');
  };

  async function getUserTitle() {
    const getUserTitle = await getData('user-title');
    setTitleData(getUserTitle.data);
  }
  useEffect(() => {
    getUserTitle();
  }, []);
  async function getSubUSerData(data: any) {
    const getsubTitle = await getData(`sub-title?id=${data}`);
    setDepartmentItems(getsubTitle?.data);
  }
  return (
    <KeyboardAwareScrollView
    style={{flex: 1, backgroundColor: COLORS.white}}
    enableOnAndroid
    extraScrollHeight={30}
    keyboardShouldPersistTaps="handled"
    contentContainerStyle={{flexGrow: 1}}
  >
       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
       <SafeAreaView style={styles.container}>
        <View style={styles.topImageContainer}>
          <Image
            source={require('../assets/topVector.png')}
            style={styles.topImage}
          />
        </View>

        <View>
          <Text style={styles.createAccountText}>Create account</Text>
        </View>
        <CustomTextField
          label="Enter full name"
          icon={<FontAwesome name={'user'} size={25} color={COLORS.black} />}
          value={fullName}
          onChangeText={fullname => setFullName(fullname)}
        />
        <View style={{width: '100%', alignItems: 'center'}}>
          <View style={{width: '90%'}}>
            <Dropdown
              showValue={''}
              placeholderText={'Select title.'}
              jsonData={titleData}
              SendValue={e => setTitle(e)}
              SetValue={setShowTitle}
              getsubData={e => getSubUSerData(e)}
              sub="yes"
              borderRadius={20}
            />
            <Dropdown
              showValue={showDepartMent}
              placeholderText={'Select department.'}
              jsonData={DepartmentItems}
              SendValue={e => setDepartment(e)}
              SetValue={setshowDepartMent}
              getsubData={e => getSubUSerData(e)}
              borderRadius={20}
            />
          </View>
        </View>
        <CustomTextField
          label="Enter email-id"
          icon={<AntDesign name={'mail'} size={20} color={COLORS.black} />}
          value={email}
          onChangeText={email => setEmail(email)}
        />

        <CustomTextField
          label="Enter mobile no."
          icon={<FontAwesome name={'mobile'} size={25} color={COLORS.black} />}
          value={mobile}
          onChangeText={mobile => setMobile(mobile)}
        />

        <CustomPasswordField
          label="Enter password"
          icon={<FontAwesome name={'lock'} size={25} color={COLORS.black} />}
          value={password}
          onChangeText={password => setPassword(password)}
        />

        <CustomPasswordField
          label="Enter confirm password"
          icon={<FontAwesome name={'lock'} size={25} color={COLORS.black} />}
          value={confirm_password}
          onChangeText={confirm_password =>
            setConfirm_password(confirm_password)
          }
        />

        <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
          <Text style={styles.forgotPasswordText}>
            You already have an account please{' '}
            <Text style={{textDecorationLine: 'underline'}}> Sign in.</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => signUp()}
          style={styles.signInButtonContainer}>
          <Text style={styles.signIn}>Create</Text>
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
        {/*     
        <Text style={styles.footerText}>
          Or Create account using social media
        </Text>
        <View style={styles.socialMedia}>
          <View style={styles.socialIconContainer}>
             <AntDesign name={"google"}
               size={40}
               color={COLORS.red} 
               style={styles.socialIcon} 
               />
               </View>
         <View style={styles.socialIconContainer}>     
          <FontAwesome name={"facebook-f"}
           size={40}
          color={COLORS.blue} 
          style={styles.socialIcon} 
          />
           </View>
          </View> */}
         
          <View style={styles.leftVectorContainer}>
        <ImageBackground
          source={require('../assets/leftVector.png')}
          style={styles.leftVectorImage}
        />
      </View>
      <Loader visible={loading} />
          </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    flex: 1,
    position: 'relative',
  },
  topImageContainer: {},
  topImage: {
    width: '100%',
    height: 100,
  },
  createAccountText: {
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '400',
    color: COLORS.bag10Bg,
    marginBottom: 20,
  },
  inputContainer: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    borderRadius: 20,
    marginHorizontal: 40,
    elevation: 10,
    marginVertical: 20,
    alignItems: 'center',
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
    width: '90%',
    marginTop: 10,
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
    fontSize: 16,
    marginTop: 7,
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
  inputIcon: {
    marginLeft: 15,
    marginRight: 5,
  },
  socialMedia: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialIconContainer: {
    backgroundColor: COLORS.white,
    elevation: 5,
    margin: 10,
    width: 70,
    height: 70,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIcon: {},
});
