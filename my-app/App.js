import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';





import MainScreen from './screens/MainScreen';
import DonjeScreen from './screens/DonjeScreen';
import ResaScreen from './screens/ResaScreen';
import MainScreen2 from './screens/MainScreen2';
import MainScreen3 from './screens/MainScreen3';
import MenuScreens from './screens/MenuScreens';
import StudentsScreen from './screens/StudentsScreen';

import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>

        <Stack.Navigator
         initialRouteName="Menu">

         <Stack.Screen name="MainScreen" 
         component={MainScreen} />

         <Stack.Screen name="DonjeScreen" 
         component={DonjeScreen} />

         <Stack.Screen name="ResaScreen" 
         component={ResaScreen} />

         <Stack.Screen
            name="MainScreen2"
           component={MainScreen2}

        />
        <Stack.Screen
            name="MainScreen3"
           component={MainScreen3}
           /> 

           <Stack.Screen
            name="Menu"
           component={MenuScreens}
           /> 
          <Stack.Screen
            name="Students"
           component={StudentsScreen}
           /> 

        </Stack.Navigator>
      
    </NavigationContainer>
  );
}



