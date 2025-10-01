import { COLORS } from '@/constant/COLORS';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeBtn({icon , title , }) {
  return (
    <TouchableOpacity style={styles.btnContainer}>
        <View style={styles.iconContainer} >

        {/* icon  */}
        {icon}
        {/* text  */}
        <Text style={{color:"white"}}>{title}</Text>
        </View>
        <View>
<MaterialIcons name="keyboard-arrow-right" size={24} color="white" />
        </View>
        {/* arrow  */}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    btnContainer:{
        backgroundColor:COLORS.momColor , 
        padding:12 , 
        justifyContent:"space-between" , 
        alignItems:"center" , 
        flexDirection:"row",
        borderRadius:12 
    } , 
    iconContainer:{
        flexDirection:"row",
        alignItems:"center",
        gap:7 , 
        
    }
})