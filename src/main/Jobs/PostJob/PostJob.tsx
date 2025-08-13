import React, {useState} from 'react';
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

const PostJob = () => {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [jobType, setJobType] = useState('');
  const [desc, setDesc] = useState('');
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const jobTypes = ['Full-time', 'Part-time', 'Remote', 'Contract'];

  const validateForm = () => {
    if (!title || !company || !location || !salary || !jobType || !desc) {
      Alert.alert('Error', 'Please fill all required fields.');
      return false;
    }
    Alert.alert('Success', 'Job posted successfully!');
    return true;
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
          {/* Dropdown */}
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
          <Button label="Post Job" onPress={validateForm} />
        </ScrollView>
      </KeyboardAvoidingView>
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
