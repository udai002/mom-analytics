import LoginButton from '@/components/LoginButton';
import LoginInput from '@/components/LoginInput';
import MomHeader from '@/components/MomHeader';
import { COLORS } from '@/constant/COLORS';
import Entypo from '@expo/vector-icons/Entypo';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';


export default function LoginPage() {

  function handleLogin(){
      router.replace("/Home/Home")
  }

  return (

    <View style={{flex:1 }}>
     <MomHeader/>
     <View style={style.container}>
      <Text style={style.headingText}>Login</Text>
      <Text>Email ID & Password Authentication</Text>
      <View style={{alignItems:"center" , width:'100%' , gap:12}}>
        <LoginInput title={"Enter Email"} icon={<Entypo name="mail" size={24} color={COLORS.momColor} style={{marginLeft:8}}  />} />
        <LoginInput title={"Enter Password"} icon={<Entypo name="lock" size={24} color={COLORS.momColor} style={{marginLeft:8}} />} type='Secret'  />
        <LoginButton title={"Proceed"} onPress={handleLogin}/>
      </View>
     </View>
    </View>

  )
}

const style = StyleSheet.create({
    container:{
      flex:1 , 
      alignItems:"center",
      paddingTop:30 ,
      gap:15
    } , 
    headingText:{
      fontWeight:"semibold",
      fontSize:24
    }
})