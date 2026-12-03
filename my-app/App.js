import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';





import MainScreen from './screens/MainScreen';
import DonjeScreen from './screens/DonjeScreen';
import ResaScreen from './screens/ResaScreen';

import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>

        <Stack.Navigator
         initialRouteName="MainScreen">

         <Stack.Screen name="MainScreen" 
         component={MainScreen} />

         <Stack.Screen name="DonjeScreen" 
         component={DonjeScreen} />

         <Stack.Screen name="ResaScreen" 
         component={ResaScreen} />

        </Stack.Navigator>
      
    </NavigationContainer>
  );
}



