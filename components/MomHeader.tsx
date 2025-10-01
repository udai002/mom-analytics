import { StyleSheet, Text, View } from 'react-native'

function MomHeader(){
    return <View style={styles.headerContainer}>
        <Text style={styles.headerText}>
            mom pharmacy
        </Text>
    </View>
}

export default MomHeader

const styles = StyleSheet.create({
    headerContainer:{
        backgroundColor:"#00A99D1A" ,
        flexDirection:'row',
        justifyContent:"center" , 
        alignItems:"center",
        height:50
    }, 
    headerText:{
        color:"#00A99D" ,
        // fontWeight:"bold" ,
        fontSize:24
    }
})