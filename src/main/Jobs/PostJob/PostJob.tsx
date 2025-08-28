import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import CustomInput from './CustomInput';
import COLORS from '../../../component/Colors';
import Button from '../../../component/Button';
import Header from '../../../component/Header';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-date-picker';
import {postData} from '../../../lib/axios';
import {useAppSelector} from '../../../redux/hooks';
import {showError, showSuccess} from '../../../component/showMessage';
import ImagePicker from 'react-native-image-crop-picker';
import Loader from '../../../component/Loader';

const PostJob = ({navigation, pageIndex}) => {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [roles, setRoles] = useState(1);
  const [image, setImage] = useState('');
  const [imageName, setImageName] = useState('');
  const [jobType, setJobType] = useState('');
  const [desc, setDesc] = useState('');
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [correctDate, setCorrectDate] = useState('2025-08-21');
  const [loading, setLoading] = useState(false);

  const jobTypes = ['Full-time', 'Part-time', 'Remote', 'Contract'];

  const {userData}: any = useAppSelector(state => state?.user);

  let Profile_Img = userData?.user?.user_detail?.profile_img;

  useEffect(() => {
    ClearState();
  }, [pageIndex]);

  const ClearState = () => {
    setTitle('');
    setCompany('');
    setLocation('');
    setSalary('');
    setImage('');
    setImageName('');
    setJobType('');
    setDesc('');
    setRoles(1);
  };

  const validateForm = async () => {
    if (
      !title ||
      !company ||
      !location ||
      !salary ||
      !jobType ||
      !desc ||
      !image
    ) {
      Alert.alert('Error', 'Please fill all required fields.');
      return false;
    }
    setLoading(true);
    let formdata = new FormData();
    formdata.append('job_title', title);
    formdata.append('company', company);
    formdata.append('location', location);
    formdata.append('salary', salary);
    formdata.append('job_type', jobType);
    formdata.append('description', desc);
    formdata.append('role_id', userData?.user?.user_detail?.title);
    formdata.append('no_of_seat', roles);
    formdata.append('lastdate_to_apply', correctDate); //2025-08-12
    formdata.append('company_image', {
      uri: `${image.path}`,
      type: `${image.mime}`,
      name: `${image.filename}`,
    });
    const result = await postData('save-job', formdata);
    if (result.status === true) {
      showSuccess(`${result?.message}`);
      ClearState();
    } else {
      showError(`${result?.message}`);
    }
    setLoading(false);
    return true;
  };

  const PickImage = async () => {
    try {
      let result = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });
      setImage(result);
      setImageName(result.filename);
    } catch (err) {
      console.log('error in picking image', err);
    }
  };

  return (
    <View style={{flex: 1}}>
      <Header name="Post a Job" search back />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <CustomInput
            placeholder="Job Title *"
            value={title}
            onChangeText={setTitle}
          />
          <CustomInput
            placeholder="Company Name *"
            value={company}
            onChangeText={setCompany}
          />
          <CustomInput
            placeholder="Location *"
            value={location}
            onChangeText={setLocation}
          />
          <CustomInput
            placeholder="Salary *"
            value={salary}
            onChangeText={setSalary}
            keyboardType="numeric"
          />
          <CustomInput
            placeholder="Total Roles *"
            value={roles}
            onChangeText={setRoles}
            keyboardType="numeric"
          />

          <TouchableOpacity onPress={() => PickImage()}>
            <CustomInput
              placeholder="Job Profile Logo *"
              value={imageName}
              //onChangeText={setRoles}
              keyboardType="numeric"
              editable={false}
              image
              calendar={true}
              onImagePress={() => PickImage()}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setOpen(true)}>
            <CustomInput
              placeholder="Last Date To Apply *"
              value={
                date
                  ? date?.toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })
                  : ''
              }
              onChangeText={setSalary}
              calendar={true}
              editable={false}
              onCalendarPress={() => setOpen(true)}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setDropdownVisible(true)}>
            <Text style={{color: jobType ? '#000' : '#888'}}>
              {jobType || 'Select Job Type *'}
            </Text>
            <Ionicons name="chevron-down-sharp" size={20} color={COLORS.grey} />
          </TouchableOpacity>

          <DatePicker
            modal
            open={open}
            date={date}
            onConfirm={selectedDate => {
              setOpen(false);
              const formattedDate = selectedDate.toISOString().split('T')[0];
              setCorrectDate(formattedDate);
              setDate(selectedDate);
            }}
            onCancel={() => setOpen(false)}
          />

          <Modal visible={dropdownVisible} transparent animationType="slide">
            <View style={styles.modalOverlay}>
              <View style={styles.modalBox}>
                <Text style={styles.modalTitle}>Select Job Type</Text>
                <FlatList
                  data={jobTypes}
                  keyExtractor={item => item}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={styles.modalItem}
                      onPress={() => {
                        setJobType(item);
                        setDropdownVisible(false);
                      }}>
                      <Text style={{color: COLORS.dark}}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
                <Button
                  label="Close"
                  onPress={() => setDropdownVisible(false)}
                />
              </View>
            </View>
          </Modal>

          <CustomInput
            placeholder="Job Description *"
            value={desc}
            onChangeText={setDesc}
            multiline
          />
          <Button label="Post Job" onPress={()=>validateForm()} loading={loading} />
          <View style={{height: 100}} />
        </ScrollView>
      </KeyboardAvoidingView>
      <Loader visible={loading}/>
    </View>
  );
};

export default PostJob;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  dropdown: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
  },
  modalBox: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: COLORS.dark,
  },
  modalItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
});
