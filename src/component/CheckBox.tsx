import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import COLORS from './Colors'
import { responsiveFontSize } from 'react-native-responsive-dimensions'

type CheckBoxProps={
    setUnionSelect : (e : any) => void,
    value:string,
    label:string
}
const CheckBox = ({ setUnionSelect, value, label }:CheckBoxProps) => {
    const[isChecked,setIsChecked]=useState(false);
    function getValue(value:string){
        setUnionSelect(value);
        setIsChecked(!isChecked);
    }
    return (
        <TouchableOpacity onPress={() => { getValue(value) }} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10,marginLeft:20 }}>
            <View
                style={{
                    width: 22,
                    height: 22,
                    backgroundColor: isChecked ?  COLORS.green : '#fff',
                    borderColor: COLORS.green,
                    borderWidth: 1,
                    borderRadius: 4,
                    marginRight: 10,
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {isChecked ? (<Text style={{ fontSize: 15, color: COLORS.white, marginBottom: 4, }}>✔</Text>) : null}

            </View>
            <Text style={{color:COLORS.black,fontFamily: 'Poppins Regular',fontWeight:'400',fontSize: responsiveFontSize(2), }}>{label}</Text>
        </TouchableOpacity>
    )
}

export default CheckBox