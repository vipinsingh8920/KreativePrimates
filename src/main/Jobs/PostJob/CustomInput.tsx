import React from 'react';
import {
  StyleSheet,
  TextInput,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import COLORS from '../../../component/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  multiline,
  keyboardType,
  calendar,
  onCalendarPress,
  editable,
  label,
  image,
  onImagePress
}) => {
  return (
    <View style={styles.container}>
      {label && (
        <Text style={{fontSize: responsiveFontSize(2), padding: 5}}>
          {label}
        </Text>
      )}
      <View style={[styles.inputWrapper, multiline && styles.multilineWrapper]}>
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
          <>
            {image ? (
              <TouchableOpacity
                onPress={onImagePress}
                style={styles.iconWrapper}>
                <Icon name="image" size={20} color={COLORS.grey} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={onCalendarPress}
                style={styles.iconWrapper}>
                <Icon name="calendar" size={20} color={COLORS.grey} />
              </TouchableOpacity>
            )}
          </>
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
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    height: responsiveHeight(6),
  },
  multilineWrapper: {
    alignItems: 'flex-start',
    height: responsiveHeight(12),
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
