import React from 'react';
import { View, Text, Button } from 'react-native';

const DonjeScreen = () => {
    return (
        <View>
            <Text>Hello from DonjeScreen</Text>

            <Button title="go to MainScreen">
                onPress={() => navigation.navigate('MainScreen')}
            </Button>
                

        </View>
    );
}

export default DonjeScreen;