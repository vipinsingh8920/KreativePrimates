import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import Header from '../component/Header';
import COLORS from '../component/Colors';
import {TextArea, TextField} from '../component/TextBox/AuthTextBox';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Button from '../component/Button';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import {RequiredField, ValidateEmail} from '../lib/validation';
import {showError, showSuccess} from '../component/showMessage';
import {postData} from '../lib/axios';
import Loader from '../component/Loader';

const HelpAndSupportScreen = () => {
  const [isloading, setIsLoading] = useState<boolean>(false);
  const [fullName, setFullNameName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const submit = async () => {
    const fullNamevalid = RequiredField('Full name', fullName.trim());
    const emailvalid = ValidateEmail(email.trim());
    const messagevalid = RequiredField('Message', message.trim());
    if (fullNamevalid.error) {
      showError(fullNamevalid.message);
      return false;
    } else if (emailvalid.error) {
      showError(emailvalid.message);
      return false;
    } else if (messagevalid.error) {
      showError(messagevalid.message);
      return false;
    }
    try {
      setIsLoading(true);
      const results = await postData('help-support', {
        fullName,
        email,
        message,
      });
      if (results.status) {
        setFullNameName('');
        setEmail('');
        setMessage('');
        showSuccess(results.message);
      } else {
        showError(results.message);
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };
  return (
    <View style={{backgroundColor: COLORS.white, flexGrow: 1}}>
      <Header name={'Help & support'} />
      <ScrollView contentContainerStyle={styles.helpContainer}>
        <TextField
          label="Enter full name"
          icon={<FontAwesome name={'user'} size={25} color={COLORS.black} />}
          value={fullName}
          onChangeText={fullname => setFullNameName(fullname)}
        />

        <TextField
          label="Enter email-id"
          icon={<AntDesign name={'mail'} size={20} color={COLORS.black} />}
          value={email}
          onChangeText={email => setEmail(email)}
        />

        <TextArea
          label="Enter your message."
          value={message}
          onChangeText={message => setMessage(message)}
        />

        <View style={{width: '85%', marginTop: 20}}>
          <Button label="Submit" onPress={() => submit()} />
        </View>
      </ScrollView>
      <Loader visible={isloading} />
    </View>
  );
};

export default HelpAndSupportScreen;

const styles = StyleSheet.create({
  helpContainer: {
    padding: 20,
    backgroundColor: '#fff',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
