
import React from 'react';
import { View, Text, FlatList } from 'react-native';

import StudentPersonalInfo from '../components/StudentPersonalInfo';

function MainScreen3() {

    const students = [
        {
            id: '1',
            Firstname: 'Resa',
            Surname: 'Miftari',
            BirthDate: '03/07/2007'
        },
        {
            id: '2',
            Firstname: 'Donjeta',
            Surname: 'Miftari',
            BirthDate: '03/07/2007'
        }
    ];

    return (
        <View>

            <Text>Hello from MainScreen3</Text>

            <FlatList
                data={students}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <StudentPersonalInfo
                        Firstname={item.Firstname}
                        Surname={item.Surname}
                        BirthDate={item.BirthDate}
                    />
                )}
            />

        </View>
    );
}

export default MainScreen3;
