import {
  View,
  TouchableOpacity,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import React, {FC, useState} from 'react';
import COLORS from '../Colors';
import Entypo from 'react-native-vector-icons/Entypo';
import DropDownPicker from 'react-native-dropdown-picker';
import RadioForm, {
  RadioButton,
  RadioButtonInput,
  RadioButtonLabel,
} from 'react-native-simple-radio-button';
import {responsiveFontSize, responsiveHeight} from 'react-native-responsive-dimensions';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
interface customTextFieldProps {
  type?: boolean;
  label?: string;
  icon?: any;
  value: any;
  onChangeText?: (e: any) => void;
}

export const CustomTextField: FC<customTextFieldProps> = ({
  label,
  icon,
  value,
  onChangeText,
}) => {
  return (
    <View style={styles.inputContainer}>
      <View
        style={{
          width: 20,
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 7,
        }}>
        {icon}
      </View>
      <TextInput
        placeholderTextColor={COLORS.bag10Bg}
        value={value}
        style={styles.textInput}
        placeholder={label}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export const TextField: FC<customTextFieldProps> = ({
  type = true,
  label,
  icon,
  value,
  onChangeText,
}) => {
  return (
    <View style={styles.inputContainerText}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 10,
        }}>
        {icon}
      </View>
      <TextInput
        editable={type}
        placeholderTextColor={COLORS.bag10Bg}
        value={value}
        style={styles.textInput}
        placeholder={label}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export const TextArea: FC<customTextFieldProps> = ({
  label,
  icon,
  value,
  onChangeText,
}) => {
  return (
    <View style={styles.inputContainerTextArea}>
      <TextInput
        placeholderTextColor={COLORS.bag10Bg}
        value={value}
        style={styles.textArea}
        placeholder={label}
        onChangeText={onChangeText}
        underlineColorAndroid="transparent"
        numberOfLines={10}
        multiline={true}
      />
    </View>
  );
};

export const CustomPasswordField: FC<customTextFieldProps> = ({
  label,
  icon,
  value,
  onChangeText,
}) => {
  const [isPasswordSecure, setIsPasswordSecure] = useState<boolean>(true);
  return (
    <View style={styles.inputContainer}>
      <View
        style={{
          width: 20,
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 7,
        }}>
        {icon}
      </View>
      <TextInput
        placeholderTextColor={COLORS.bag10Bg}
        value={value}
        style={styles.textInput}
        placeholder={label}
        onChangeText={onChangeText}
        secureTextEntry={isPasswordSecure}
      />
      <TouchableOpacity
        style={{marginRight: 14}}
        onPress={() => setIsPasswordSecure(!isPasswordSecure)}>
        <Entypo
          color={COLORS.black}
          size={25}
          name={isPasswordSecure ? 'eye-with-line' : 'eye'}
        />
      </TouchableOpacity>
    </View>
  );
};
type SelectOption = {
  borderRedius?: number;
  open: boolean;
  value: null;
  items: any;
  setOpen: (e: any) => void;
  setValue: (e: any) => void;
  setItems: (e: any) => void;
  icon: any;
};
export const SelectOption: FC<SelectOption> = ({
  borderRedius = 10,
  open,
  value,
  items,
  setOpen,
  setValue,
  setItems,
  icon,
}) => {
  return (
    <View style={[styles.selectBox, {borderRadius: borderRedius}]}>
      <View
        style={{
          width: 20,
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 7,
        }}>
        {icon}
      </View>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        searchable={true}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        placeholder={'Choose a department'}
        style={{borderColor: COLORS.white, width: '88%'}}
        dropDownContainerStyle={{width: '88%'}}
      />
    </View>
  );
};

type RadioButtonProps = {
  radio_props: any;
  formHorizontal: boolean;
  value: string | number;
  setValue: (e: any) => void;
};

export const RadioBox: FC<RadioButtonProps> = ({
  radio_props,
  formHorizontal,
  value,
  setValue,
}) => {
  return (
    <View style={{marginHorizontal: 17, marginVertical: 7}}>
      <RadioForm formHorizontal={formHorizontal} animation={true}>
        {/* To create radio buttons, loop through your array of options */}
        {radio_props.map((obj: any, i: number) => (
          <RadioButton labelHorizontal={true} key={i}>
            {/*  You can set RadioButtonLabel before RadioButtonInput */}
            <RadioButtonInput
              obj={obj}
              index={i}
              isSelected={value === obj.value}
              onPress={(value: string) => setValue(value)}
              borderWidth={1}
              buttonInnerColor={COLORS.green}
              buttonOuterColor={
                value === obj.value ? COLORS.green : COLORS.black
              }
              buttonSize={15}
              buttonOuterSize={25}
              buttonWrapStyle={{marginLeft: 10}}
            />
            <RadioButtonLabel
              obj={obj}
              index={i}
              labelHorizontal={true}
              onPress={(value: string) => setValue(value)}
              labelStyle={{
                fontSize: responsiveFontSize(2.3),
                color: COLORS.black,
              }}
            />
          </RadioButton>
        ))}
      </RadioForm>
    </View>
  );
};

type CalenderDateProps = {
  dateReturn: (e: any) => void;
  icon: any;
  showDataResult: string;
};

export const CalenderDate: FC<CalenderDateProps> = ({
  dateReturn,
  icon,
  showDataResult = '',
}) => {
  const [isDatePickerVisible, setDatePickerVisibility] =
    useState<boolean>(false);
  const [showDate, setShowDate] = useState<string>(
    showDataResult == ''
      ? 'DD-MM-YYYY'
      : moment(showDataResult).format('DD-MMM-yyyy'),
  );

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (datetime: any) => {
    setShowDate(moment(datetime).format('DD-MMM-yyyy'));
    dateReturn(moment(datetime).format('yyyy-MM-DD'));
    hideDatePicker();
  };

  return (
    <View style={styles.datePickerStyle}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 7,
        }}>
        {icon}
      </View>
      <TouchableOpacity
        onPress={() => setDatePickerVisibility(true)}
        style={styles.datePicker}>
        <Text style={{color: COLORS.bag10Bg}}>{showDate}</Text>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: 7,
          }}>
          <MaterialCommunityIcons
            name={'calendar-search'}
            size={25}
            color={COLORS.black}
          />
        </View>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        maximumDate={new Date()}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        is24Hour={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  datePickerStyle: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    marginHorizontal: 20,
    elevation: 10,
    marginVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  datePicker: {
    height: 48,
    width: '87%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectBox: {
    zIndex: 2,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    marginHorizontal: 20,
    elevation: 10,
    marginVertical: 20,
    alignItems: 'center',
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
    height:responsiveHeight(5)
  },
  inputContainerText: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    borderRadius: 10,
    marginHorizontal: 20,
    elevation: 10,
    marginVertical: 20,
    alignItems: 'center',
    shadowColor:"#000",
    shadowOffset:{width:0,height:2},
    shadowRadius:4,
    shadowOpacity: 0.1,
    height:responsiveHeight(5)
  },
  textArea: {
    margin: 5,
    height: 150,
    flex: 1,
    textAlignVertical: 'top',
    color: COLORS.bag10Bg,
  },
  inputContainerTextArea: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    borderRadius: 10,
    marginHorizontal: 20,
    elevation: 10,
    marginVertical: 20,
    alignItems: 'center',
    shadowColor:"#000",
    shadowOffset:{width:0,height:2},
    shadowRadius:4,
    shadowOpacity:0.1
  },
  textInput: {
    flex: 1,
    color: COLORS.bag10Bg,
  },
});
