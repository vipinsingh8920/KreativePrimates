import React from 'react';
import {StyleSheet, TextInput, View, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import COLORS from '../../../component/Colors';
import {responsiveHeight} from 'react-native-responsive-dimensions';

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  multiline,
  keyboardType,
  calendar,
  onCalendarPress,
  editable,
}) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputWrapper,
          multiline && styles.multilineWrapper, // different style for multiline
        ]}>
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          placeholderTextColor={COLORS.grey}
          keyboardType={keyboardType || 'default'}
          editable={editable}
        />
        {calendar && (
          <TouchableOpacity
            onPress={onCalendarPress}
            style={styles.iconWrapper}>
            <Icon name="calendar" size={20} color={COLORS.grey} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center', // ✅ vertical center for single-line
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    height: responsiveHeight(6), // single-line height
  },
  multilineWrapper: {
    alignItems: 'flex-start', // ✅ top alignment for multiline
    height: responsiveHeight(12), // bigger height for multiline
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    paddingHorizontal: 5,
    color: COLORS.grey,
  },
  multilineInput: {
    textAlignVertical: 'top',
    height: '100%',
  },
  iconWrapper: {
    paddingLeft: 8,
  },
});
