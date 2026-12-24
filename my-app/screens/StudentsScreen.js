import React from 'react';
import { View } from 'react-native';
import StudentDetail from '../components/StudentDetail';

import Donjeta from '../assets/donjeta.jpeg';
export default function StudentScreen(){
    return(
        <View>
            <StudentDetail
             name="Ana"
             description="Learning React Native and mobile Development."
             image={Donjeta}
            />

            <StudentDetail
             name="Albert"
             description="Learning React Native and mobile Development."
             image={Donjeta}
            />

            <StudentDetail
             name="Ema"
             description="Learning React Native and mobile Development."
             image={Donjeta}
            />

            
        </View>
    )

}