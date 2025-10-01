import { COLORS } from "@/constant/COLORS";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Stack } from "expo-router";
import { StatusBar, TouchableOpacity } from "react-native";
import { Provider } from 'react-redux';
import store from "../store";

export default function RootLayout() {
  return <Provider store={store}>
  <StatusBar backgroundColor="#00A99D1A" />
  <Stack>
    <Stack.Screen name="index" options={{headerShown:false}} />
    <Stack.Screen name="Home/Home" options={{
      headerStyle:{
        backgroundColor:"#00A99D1A",
      } , 
      title:"mom pharmacy" , 
      headerTintColor:COLORS.momColor , 
      headerRight:()=><TouchableOpacity><FontAwesome name="user-circle-o" size={24} color={COLORS.momColor} /></TouchableOpacity>
    }}/>
    <Stack.Screen name="Scanners/QrScanner" options={{headerShown:false}}/>
    <Stack.Screen name="products/ProductDetails" options={{
      title:"Viewing product"
    }} />
  </Stack>
  </Provider>;
}
