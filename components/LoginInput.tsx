import { COLORS } from '@/constant/COLORS';
import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

type loginInputProps = {
    title:string , 
    type?:"Secret" | undefined ,
    icon:any , 
    onChangeText: (text: string) => void,
    value:string
}



export default function LoginInput({title , type, icon , onChangeText , value}:loginInputProps) {
  return (
    <View style={styles.container}>
      {/* icon */} 
        {icon}
      {/* input  */}
      <TextInput  placeholder={title} style={{flexGrow:1, width:"75%" }} onChangeText={onChangeText} value={value}/>
      {type && <View>
        <Feather name="eye" size={22} color={COLORS.momColor} />
        </View>}
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        gap:6 , 
        borderColor:COLORS.momColor ,
        borderWidth:2 ,
        alignItems:"center",
        // justifyContent:"center",
        borderRadius:12,
        width:'90%',
        padding:8 , 
        paddingHorizontal:8
    }
})