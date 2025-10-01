import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoginPage from './Authentication/LoginPage';

export default function Index() {

 return     <SafeAreaView style={{flex:1}}><View style={{flex:1}}>
  <LoginPage/>
 </View>
 </SafeAreaView>
}


