import { COLORS } from '@/constant/COLORS'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

export default function ScannerButtons({icon , title , onPress}) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} >
        {icon}
      <Text style={{color:"white" , width:100 , textAlign:"center"}}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:COLORS.momColor , 
        padding:12 , 
        flexDirection:"column",
        gap:5 , 
        justifyContent:"center" , 
        alignItems:"center" , 
        borderRadius:12 , 
        flexGrow:1 , 
        paddingVertical:26
    }
})