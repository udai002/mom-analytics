import { COLORS } from '@/constant/COLORS'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

export default function LoginButton({title , onPress}) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} >
        <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:COLORS.momColor ,
        width:"90%" , 
        padding:12 , 
        alignItems:"center",
        borderRadius:12 , 
    } , 
    btnText:{
        color:"white" , 
        fontWeight:"semibold" , 
        fontSize:18
    }
})

