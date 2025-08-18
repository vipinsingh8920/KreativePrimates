import React,{FC, useState} from 'react';
import {View, TextInput,StyleSheet, TouchableOpacity} from 'react-native';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from '../../component/Colors';
import { responsiveWidth } from 'react-native-responsive-dimensions';

interface SearchBoxProps{
    search:any,
    setSearch ?: (e : any) => void,
}

const SearchBox:FC<SearchBoxProps> = ({search,setSearch}) => {
   
  return (
    <View style={{width:'100%',
        height:45,
        borderRadius:8,
        borderColor:COLORS.dark,
        borderWidth:1,
        justifyContent:'space-around',
        alignItems:'center',flexDirection:'row'}}>
         <View style={{width:40,justifyContent:'center',alignItems:'center'}}>
           <Octicons name="search"  color={COLORS.dark} size={25} />
         </View>
         <View>
           <TextInput
           placeholder="Enter name,email,mobile no..."
           onChangeText={(search)=>setSearch(search)}
           value={search}
           placeholderTextColor={COLORS.dark}
           style={styles.textBox}
           />
         </View>
          <TouchableOpacity onPress={()=>setSearch('')} style={{width:40,justifyContent:'center',alignItems:'center'}}>
          {search&&
           <Ionicons name="close" color={COLORS.dark} size={25} />}
          </TouchableOpacity>
         </View>
  );
};

export default SearchBox;

const styles = StyleSheet.create({
    textBox:{
      color:COLORS.dark,
      width:responsiveWidth(70),
    }
  });