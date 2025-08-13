import {
  StyleSheet,
  TouchableOpacity,
  Image,
  Text,
  View,
  ScrollView,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header from '../component/Header';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../component/RootStackParamList';
import COLORS from '../component/Colors';
import {
  CalenderDate,
  RadioBox,
  SelectOption,
  TextField,
} from '../component/TextBox/AuthTextBox';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Button from '../component/Button';
import MCamera from '../component/MCamera';
import OPenCamera from '../component/OPenCamera';
import {
  LengthWithRequired,
  RequiredField,
  ValidateEmail,
} from '../lib/validation';
import {showError, showSuccess} from '../component/showMessage';
import Loader from '../component/Loader';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateProfile} from '../redux/action';
import Dropdown from '../component/TextBox/Dropdown';
import {getData} from '../lib/axios';

interface RegisterScreenProps {
  navigation: StackNavigationProp<RootStackParamList, 'RegisterScreen'>;
}

const EditProfileScreen = ({navigation}: RegisterScreenProps) => {
  const {loading, userData} = useAppSelector(state => state.user);
  const [userName, setUserName] = useState<string>(
    userData?.user?.user_detail?.userName,
  );

  const [fullName, setFullName] = useState<string>(userData?.user?.name);
  const [email, setEmail] = useState<string>(userData?.user?.email);
  const [mobile, setMobile] = useState<string>(
    userData?.user?.user_detail?.mobile,
  );
  const [openCamera, setOpenCamera] = useState<boolean>(false);
  const [title, setTitle] = useState<string>(
    userData?.user?.user_detail?.title,
  );
  const [showTitle, setShowTitle] = useState<string>(
    userData?.user?.user_detail?.showTitle,
  );
  const [titleData, setTitleData] = useState<any>([]);
  const [height, setHeight] = useState<string>(
    userData?.user?.user_detail?.height,
  );
  const [weight, setWeight] = useState<string>(
    userData?.user?.user_detail?.weight,
  );
  const [dob, setDob] = useState<string>('');
  const [age, setAge] = useState<string>(userData?.user?.user_detail?.age);
  const [dateTime, setDateTime] = useState<any>(
    userData?.user?.user_detail?.dod,
  );
  const [image, setImage] = useState(userData?.user?.user_detail?.profile_img);
  //sub title
  const [DepartmentItems, setDepartmentItems] = useState([]);
  const [department, setDepartment] = useState<any>(
    userData?.user?.user_detail?.department,
  );
  const [showDepartMent, setshowDepartMent] = useState<string>(
    userData?.user?.user_detail?.showDepartment,
  );
  //sub title
  //department
  const [userProfile, setUserProfile] = useState<string>(
    userData?.user?.user_detail?.profile_img,
  );

  //department
  //union
  var radio_props = [
    {label: 'Union', value: 'union'},
    {label: 'Non union', value: 'non_union'},
  ];
  const [union_select, setUnionSelect] = useState<string>(
    userData?.user?.user_detail?.union_nonunion,
  );

  //union
  const dispatch = useAppDispatch();

  const ProfileUpdate = async () => {
    // const userNameValid = RequiredField('Username', userName.trim());
    // const fullNameValid = RequiredField('Fullname', fullName.trim());
    // const emailvalid = ValidateEmail(email.trim());

    // const mobileValid = LengthWithRequired(mobile.trim(), 'Mobile number', 5);
    // const titleValid = RequiredField('Title', title.trim());
    // const departmentValid = RequiredField('Department', department.trim());

    // const heightValid = ('Height', height.trim());
    // const weightValid = RequiredField('Weight', weight.trim());
    // const dobValid = RequiredField('Date of birth', dateTime);
    // const ageValid = RequiredField('Age', age.trim());
    // const union_selectValid = RequiredField('Union & Non union', union_select);

    // if (userNameValid.error) {
    //   showError(userNameValid.message);
    //   return false;
    // } else if (fullNameValid.error) {
    //   showError(fullNameValid.message);
    //   return false;
    // } else if (emailvalid.error) {
    //   showError(emailvalid.message);
    //   return false;
    // } else if (mobileValid.error) {
    //   showError(mobileValid.message);
    //   return false;
    // } else if (titleValid.error) {
    //   showError(titleValid.message);
    //   return false;
    // } else if (departmentValid.error) {
    //   showError(departmentValid.message);
    //   return false;
    // } else if (heightValid.error) {
    //   showError(heightValid.message);
    //   return false;
    // } else if (weightValid.error) {
    //   showError(weightValid.message);
    //   return false;
    // } else if (dobValid.error) {
    //   showError(dobValid.message);
    //   return false;
    // } else if (ageValid.error) {
    //   showError(ageValid.message);
    //   return false;
    // } else if (union_selectValid.error) {
    //   showError(union_selectValid.message);
    //   return false;
    // }
    RequiredField;
    if (!userName) {
      showError('UserName is Required!');
      return false;
    } else if (!fullName) {
      showError('FullName is Required!');
      return false;
    } else if (!email) {
      showError('Email is Required!');
      return false;
    } else if (!mobile) {
      showError('Mobile is Required!');
      return false;
    } else if (!title) {
      showError('Title is Required!');
      return false;
    } else if (!height) {
      showError('Height is Required!');
      return false;
    } else if (!weight) {
      showError('Weight is Required!');
      return false;
    } else if (!dateTime) {
      showError('DateTime Required!');
      return false;
    } else if (!age) {
      showError('Age is Required');
      return false;
    } else if (!union_select) {
      showError('Union is Required');
      return false;
    } else {
      try {
        const bodyData = {
          userName: userName,
          name: fullName,
          email: email,
          mobile: mobile,
          title: title,
          department: department,
          height: height,
          weight: weight,
          dateTime: dateTime,
          age: age,
          union_select: union_select,
          showTitle: showTitle,
          showDepartment: showDepartMent,
          profile_image: image,
        };

        const formData = new FormData();

        for (const key in bodyData) {
          if (key === 'profile_image' && bodyData[key]) {
            const image = bodyData[key];
            formData.append('profile_image', {
              uri: image,
              type: 'image/jpeg',
              name: `profile_${Date.now()}.jpg`,
            });
          } else {
            formData.append(key, bodyData[key]?.toString() ?? '');
          }
        }
        const resultUpdateProfile = await dispatch(updateProfile(formData));
        showSuccess(resultUpdateProfile?.payload?.result?.message);
      } catch (error) {
        console.warn(error);
      }
    }
  };

  function ageCalculate(dateString: string) {
    setDateTime(dateString);
    const today = new Date();
    const birthDate = new Date(dateString);

    const yearsDifference = today.getFullYear() - birthDate.getFullYear();

    const isBeforeBirthday =
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate());

    const age = isBeforeBirthday ? yearsDifference - 1 : yearsDifference;
    setAge(`${age}`);
  }

  function imageUpload(imagePath: string) {
    setImage(imagePath.data);
  }

  async function getUserTitle() {
    const getUserTitle = await getData('user-title');
    setTitleData(getUserTitle.data);
  }
  useEffect(() => {
    getUserTitle();
  }, []);
  async function getSubUSerData(data: any) {
    const getsubTitle = await getData(`sub-title?id=${data}`);
    setDepartmentItems(getsubTitle.data);
  }

  return (
    <ScrollView style={styles.container}>
      <Header name={'Edit portfolio'} />
      <View style={styles.profile}>
        <View>
          <View style={styles.profileAvatarWrapper}>
            {image ? (
              <Image
                alt=""
                source={{
                  uri: `${image}`,
                }}
                style={styles.profileAvatar}
              />
            ) : (
              <Image
                alt=""
                source={{
                  uri: `${userProfile}`,
                }}
                style={styles.profileAvatar}
              />
            )}
            <TouchableOpacity onPress={() => setOpenCamera(!openCamera)}>
              <View style={styles.profileAction}>
                <FeatherIcon color="#fff" name="edit-3" size={15} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <Text style={styles.profileName}>{userName}</Text>
          <Text style={styles.profileAddress}>{showTitle}</Text>
          <Text style={styles.profileAddress}>{showDepartMent}</Text>
        </View>
      </View>

      <Dropdown
        showValue={showTitle}
        placeholderText={'Select title.'}
        jsonData={titleData}
        SendValue={e => setTitle(e)}
        SetValue={setShowTitle}
        getsubData={e => getSubUSerData(e)}
        sub="yes"
      />

      <TextField
        label="Enter user name"
        icon={<Fontisto name={'user-secret'} size={25} color={COLORS.black} />}
        value={userName}
        onChangeText={userName => setUserName(userName)}
      />

      <Dropdown
        showValue={showDepartMent}
        placeholderText={'Select department.'}
        jsonData={DepartmentItems}
        SendValue={e => setDepartment(e)}
        SetValue={setshowDepartMent}
        getsubData={e => getSubUSerData(e)}
      />

      <TextField
        label="Enter full name"
        icon={<FontAwesome name={'user'} size={25} color={COLORS.black} />}
        value={fullName}
        onChangeText={fullname => setFullName(fullname)}
      />

      <TextField
        type={false}
        label="Enter email-id"
        icon={<AntDesign name={'mail'} size={20} color={COLORS.black} />}
        value={email}
        onChangeText={email => setEmail(email)}
      />

      <TextField
        label="Enter mobile no."
        icon={<FontAwesome name={'mobile'} size={25} color={COLORS.black} />}
        value={mobile}
        onChangeText={mobile => setMobile(mobile)}
      />

      <TextField
        label="Enter height"
        icon={<MaterialIcons name={'height'} size={25} color={COLORS.black} />}
        value={height}
        onChangeText={height => setHeight(height)}
      />

      <TextField
        label="Enter weight"
        icon={
          <MaterialIcons
            name={'monitor-weight'}
            size={25}
            color={COLORS.black}
          />
        }
        value={weight}
        onChangeText={weight => setWeight(weight)}
      />

      <CalenderDate
        dateReturn={ageCalculate}
        icon={
          <MaterialIcons
            name={'calendar-month'}
            size={25}
            color={COLORS.black}
          />
        }
        showDataResult={dateTime}
      />

      <TextField
        label="age"
        icon={<FontAwesome name={'calendar'} size={25} color={COLORS.black} />}
        value={age}
        onChangeText={age => setAge(age)}
      />

      <View style={{flexDirection: 'row'}}>
        <RadioBox
          radio_props={radio_props}
          formHorizontal={true}
          value={union_select}
          setValue={setUnionSelect}
        />
      </View>

      <View style={{marginHorizontal: 20, marginBottom: 20, marginTop: 20}}>
        <Button label="Submit" onPress={() => ProfileUpdate()} />
      </View>
      <OPenCamera
        open={openCamera}
        deviceType={'photo'}
        closeCamera={setOpenCamera}
        image={imageUpload}
        cropWidth={500}
        cropHeight={500}
      />

      <Loader visible={loading} />
    </ScrollView>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
  },
  /** Profile */
  profile: {
    padding: 24,
    backgroundColor: '#fff',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarWrapper: {
    position: 'relative',
  },
  profileAvatar: {
    width: 72,
    height: 72,
    borderRadius: 9999,
  },
  profileAction: {
    position: 'absolute',
    right: -4,
    bottom: -10,
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: 9999,
    backgroundColor: '#007bff',
  },
  profileName: {
    marginTop: 10,
    fontSize: 19,
    fontWeight: '600',
    color: '#414d63',
    textAlign: 'center',
  },
  profileAddress: {
    fontSize: 16,
    color: '#989898',
    textAlign: 'center',
  },
});
