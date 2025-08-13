import { ActivityIndicator, View, } from 'react-native'
import React, { FC } from 'react'
import COLORS from './Colors'
import Modal from "react-native-modal";

type LoaderProps={
    visible:boolean
}

const Loader:FC<LoaderProps> = ({visible}) => {
  return (
    <Modal isVisible={visible} >
    <View style={{flex:1,
        justifyContent:'center',
        alignItems:'center'}}>
     <ActivityIndicator size={"large"} color={COLORS.primary} />
    </View>
    </Modal>
  )
}

export default Loader

