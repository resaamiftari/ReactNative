import React from "react";
import { View, Text ,StyleSheet} from "react-native";

function StudentPersonalInfo({Firstname,Surname,BirthDate,}){
    return (
        <View style={styles.card}>
            <Text style={styles.Firstname}>{Firstname}</Text>
            <Text style={styles.text}>Surname: {Surname}</Text>
            <Text style={styles.text}>Birth Date: {BirthDate}</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    text:{
        fontSize: 16,
        color: '#555555',
        marginBottom: 5,
    },
    Firstname:{
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#222222',
    },
    card:{
        backgroundColor: '#c2c1c1',
        padding: 20,
        margin: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#d0cece',
    },
    Surname:{
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#222222',
    },
    BirthDate:{
        fontSize: 17,
        fontWeight: 'bold',
        color: '#5dcdaf',
        marginTop: 10,
    }
})
   
export default StudentPersonalInfo;