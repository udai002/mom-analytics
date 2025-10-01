import { COLORS } from '@/constant/COLORS';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGetPostsQuery } from '../../services/jsonPlaceholderApi';

export default function ProductDetails() {

  const {id}  = useLocalSearchParams()
  const {data , error , isLoading} = useGetPostsQuery(id)
  const [openModal , setOpenModal] = useState(false)

    if(isLoading) return <View style={{flex:1 , justifyContent:"center" , alignItems:"center"}}><ActivityIndicator size={24} color={COLORS.momColor}/></View>

    console.log(error , data)

    function displayObject(item){
      console.log(typeof item)
      if(typeof item === "object" && item!==null){
        Object.entries(item).map(item=><View key={item[0]} style={{flexDirection:"row", gap:2 }}>
         <View> <Text style={{fontWeight:"bold"}}>{item[0]}:</Text></View><View><Text>{String(item[1])}</Text></View>
        </View>)
      }else{
        return <Text>{item}</Text>
      }
    }


  return (
    <View style={styles.container}>
      <Modal animationType='slide' visible={openModal}>
        <View style={{height:200 , borderWidth:3 , position:'fixed' , bottom:0
        }}>
          <Text>this is open modal in this app</Text>
        </View>      
      </Modal>
      <TouchableOpacity style={{position:"absolute" , right:10   , backgroundColor:COLORS.momColor , padding:7  , borderRadius:22 , alignItems:"center"}} onPress={()=>{setOpenModal(!openModal)}}><FontAwesome name="edit" size={24} color="white" /></TouchableOpacity>
      <Image source={require('../../assets/images/splash-icon.png')} style={styles.medicineImage} />
      <View>
      <ScrollView style={{padding:12 , paddingTop:20 , paddingBottom:300}}>
      {data && <>{Object.entries(data.data).map((item)=><View key={item[0]} style={{flexDirection:'row', gap:1 , justifyContent:"space-around" , marginTop:4}}>
        <View style={{flexDirection:"row" ,  width:"50%"}}><Text style={{fontWeight:"bold"}}>{item[0]}</Text><Text>:</Text></View><View style={{width:"40%"}}>{displayObject(item[1])}</View>
      </View>)}</>}
    </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  medicineImage:{
    width:'90%' , 
    height:'30%' , 
  },
  container:{
    flex:1 , 
    alignItems:"center",
    width:"100%" , 
    marginTop:12
  }
})