import { ScrollView, StyleSheet, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from '../component/Header'
import HTMLView from 'react-native-htmlview';
import COLORS from '../component/Colors';
import { getData } from '../lib/axios';
import Loader from '../component/Loader';

const PrivacyAndPoliciesScreen = () => {
const[data,setData]=useState<string>('');
const[isLoading,setIsLoading]=useState<boolean>(false);
  const getPrivacy = async()=>{
    try {
        setIsLoading(true)
        const result = await getData('privacy-policy');
        setData(result.data.privacy_and_policies)
        setIsLoading(false)
    } catch (error) {
      console.log(error);
    }
  } 
 useEffect(()=>{
  getPrivacy()
 },[]);
  return (
    <ScrollView contentContainerStyle={{flexGrow:1,backgroundColor:COLORS.white}}>
      <Header name={"Privacy & policies"}/>
     <View style={{padding: 24}}>
      <HTMLView
        value={data}
        stylesheet={htmlStyleSheet}
      />
      </View>
      <Loader visible={isLoading} />
    </ScrollView>
  )     
}

export default PrivacyAndPoliciesScreen

const htmlStyleSheet = StyleSheet.create({
  h1: {
    color: COLORS.dark
  },
  div:{
    color: COLORS.dark 
  },
  h2: {
    color: COLORS.dark
  },
  h3: {
    color: COLORS.dark
  },
  h4: {
    color: COLORS.dark
  },
  h5: {
    color: COLORS.dark
  },
  span:{
     color: COLORS.dark
  },
  p: {
    color: COLORS.dark
  },
  li:{
    color: COLORS.dark
  }
})

