import React from 'react';
import { View, Text, StyleSheet ,Image} from 'react-native';

function StudentDetail({name,description,image}) {
    return (
        <View style={styles.card}>

         <Image src={image} style={styles.image} />

          <View style={styles.info}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>

       </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f4f0f0',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#c6c4c4',
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    info: {
        flex: 1,
        marginLeft: 15,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#3d7dde',
        marginBottom: 5,
    },   
    description: {
        fontSize: 16,
        color: '#b6d9e1',
    },
});

export default StudentDetail; 

