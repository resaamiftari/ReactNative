import React from 'react';
import { View, Text,Button } from 'react-native';

function MainScreen() {
    return (
        <View>
            <Text>Hello from MainScreen</Text>

            <Button title="go to DonjeScreen"
                onPress={() => navigation.navigate('DonjeScreen')}
            />
        </View>
    );
}

export default MainScreen;