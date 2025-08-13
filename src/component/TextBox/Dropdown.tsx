import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import React, {FC, useRef, useState, useEffect, memo} from 'react';
import COLORS from '../Colors';
import {LogBox} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';

type DropdownProps = {
  showValue: string;
  placeholderText: string;
  jsonData: any;
  SendValue: (e: any) => void;
  SetValue: (e: any) => void;
  getsubData: (e: any) => void;
  sub?: string;
  borderRadius?: number;
};
const Dropdown: FC<DropdownProps> = ({
  showValue,
  placeholderText,
  jsonData,
  SendValue,
  SetValue,
  getsubData,
  sub = 'no',
  borderRadius = 10,
}) => {
  const [search, setSearch] = useState('');
  const [clicked, setClicked] = useState(false);
  const [data, setData] = useState(jsonData);
  //console.log("dataatt",data,jsonData);
  const [selectedCountry, setSelectedCountry] = useState(showValue);
  const searchRef = useRef();

  useEffect(() => {
    LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, []);

  const onSearch = (search: string) => {
    if (search !== '') {
      let tempData = data.filter((item: any) => {
        return item.value.toLowerCase().indexOf(search.toLowerCase()) > -1;
      });
      setData(tempData);
    } else {
      setData(jsonData);
    }
  };
  const subData = (item: any) => {
    if (sub == 'yes') {
      getsubData(item);
    }
  };
  return (
    <View style={{marginVertical: 10, zIndex: -99999}}>
      <TouchableOpacity
        style={{
          backgroundColor: COLORS.white,
          flexDirection: 'row',
          marginHorizontal: 20,
          marginVertical: 10,
          borderRadius: borderRadius || 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 50,
          paddingHorizontal: 12,
          zIndex: 3,

          // Android shadow
          elevation: 5,

          // iOS shadow
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.1,
          shadowRadius: 4,
        }}
        onPress={() => {
          setClicked(!clicked);
        }}>
        <Text style={{fontWeight: '600', color: COLORS.bag10Bg}}>
          {selectedCountry == '' ? placeholderText : selectedCountry}
        </Text>
        {clicked ? (
          <AntDesign
            name="up"
            size={responsiveFontSize(2)}
            color={COLORS.black}
          />
        ) : (
          <AntDesign
            name="down"
            size={responsiveFontSize(2)}
            color={COLORS.black}
          />
        )}
      </TouchableOpacity>
      {clicked ? (
        <View
          style={{
            marginTop: 14,
            elevation: 5,
            minHeight: 50,
            maxHeight: 300,
            alignSelf: 'center',
            width: '90%',
            backgroundColor: '#fff',
            borderRadius: 10,
          }}>
          <FlatList
            nestedScrollEnabled
            data={jsonData}
            renderItem={({item, index}) => {
              return (
                <TouchableOpacity
                  style={{
                    width: '85%',
                    alignSelf: 'center',
                    height: 50,
                    justifyContent: 'center',
                    borderBottomWidth: 0.5,
                    borderColor: '#8e8e8e',
                  }}
                  onPress={() => {
                    SendValue(`${item.id}`);
                    SetValue(item.value);
                    subData(item.id);
                    setSelectedCountry(item.value);
                    setClicked(!clicked);
                    onSearch('');
                    setSearch('');
                  }}>
                  <Text style={{fontWeight: '600', color: COLORS.black}}>
                    {item.value}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      ) : null}
    </View>
  );
};

export default memo(Dropdown);
