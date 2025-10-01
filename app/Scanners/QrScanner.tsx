import { COLORS } from '@/constant/COLORS';
import { Camera, CameraView } from 'expo-camera';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from "react-native-svg";

export default function QrScanner() {
   const [hasPersmission , setPermission] = useState(null)
  const [scanned , setScanned] = useState(null)
  const [qrData , setQrData] = useState(null)

  const scannerMoveAnimation = useRef(new Animated.Value(0)).current

  useEffect(()=>{
    setQrData(null)
    async function getCameraPermission(){
      const {status} = await Camera.requestCameraPermissionsAsync()
      setPermission(status==="granted")
    }

    getCameraPermission()
Animated.loop(
   Animated.sequence([
      Animated.timing(scannerMoveAnimation , {
        toValue:230 , 
        duration: 1000,
        useNativeDriver: true,
        
      }),
      Animated.timing(scannerMoveAnimation, {
    toValue: 0,
    duration: 1000,
    useNativeDriver: true,
  }),
    ])
).start()
   

  } , [])

  function handleBarcodeScanned({ type, data }){
     setScanned(true);
     router.setParams({scannerCode:data})
     router.replace({
      pathname:"/products/ProductDetails" , 
      params:{id:data}
     })}
  
  if(hasPersmission === null){
    return <View>
      <Text>Loading permissoin...</Text>
    </View>
  }

  if(hasPersmission === false){
    return <View>
      <Text>Camera access denied</Text>
    </View>
  }
  
  return (
    <View  style={styles.container}>
      <CameraView 
      onBarcodeScanned={scanned?undefined:handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "pdf417"],
        }}
       style={{flex:1 ,position:"absolute" ,top:0 , left:0 , height:'100%' , width:'100%' ,justifyContent:"center" , alignItems:"center"}}
      />
        <View style={{height:"100%" , width:"100%", justifyContent:"center" , alignItems:"center" ,}}>
          <Animated.Image source={require("@/assets/images/ScannerLIne.png")} style={{width:"65%" , height:"50%" , position:"absolute" , marginTop:100 , transform:[{translateY:scannerMoveAnimation}]}} />
           <Svg height="50%" width="80%" style={{margin:"auto"}} >
        <Rect
          x="25"
          y="50"
          width="240"
          height="240"
          stroke={COLORS.momColor}
          strokeWidth="3"
          fill="transparent"
          strokeDasharray="78 , 20" // 10 = dash length, 5 = gap
          rx="15" // border radius
          ry="15"
        />
      </Svg>
        </View> 
      
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  overlay:{
    borderWidth:3 , 
    borderColor:COLORS.momColor , 
    padding:12 , 
    width:"80%" , 
    height:'40%',
    borderStyle:"dashed"
  }
})