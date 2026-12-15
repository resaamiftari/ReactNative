
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import StudentPersonalInfo from '../components/StudentPersonalInfo';

function MainScreen2({navigation}) {
    return (
        <View >
            <Text >Hello from MainScreen2</Text>

            <StudentPersonalInfo
                Firstname="Resa"
                Surname="Miftari"
                BirthDate="03/07/2007"
            />
              <StudentPersonalInfo
                Firstname="Donjeta"
                Surname="Miftari"
                BirthDate="03/07/2007"
            />
            
            <Button title="go to MainScreen2"
                onPress={() => navigation.navigate('MainScreen2')}
            />
        </View>
    );
}
 export default MainScreen2;