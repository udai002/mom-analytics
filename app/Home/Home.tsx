import HomeBtn from '@/components/HomeBtn';
import ScannerButtons from '@/components/ScannerButtons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function Home() {
    function navigateQr(){
        router.push("/Scanners/QrScanner")
    }
  return (
    <View style={styles.container} >
        <View style={styles.scannerContainer}>
      <ScannerButtons icon={<MaterialIcons name="qr-code-scanner" size={32} color="white" />} onPress={navigateQr} title={"QR Scanner"}/>
      <ScannerButtons icon={<FontAwesome name="barcode" size={32} color="white" />} title={"Barcode"} onPress={()=>{}}/>
        </View>
        <View style={{gap:12}}>
            <HomeBtn icon={<MaterialCommunityIcons name="package" size={24} color="white" />} title={"Live Orders"}/>
            <HomeBtn icon={<MaterialIcons name="list-alt" size={24} color="white" />} title={"Product list"}/>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    scannerContainer:{
        flexDirection:"row" , 
        gap:12 , 
        // padding:12,
        paddingVertical:20
    },
    container:{
        padding:20
    }
})