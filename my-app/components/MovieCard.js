import React from "react";
import { View, Text ,StyleSheet} from "react-native";

function MovieCard({title,year,genre,rating}){
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.text}>Year: {year}</Text>
            <Text style={styles.text}>Genre: {genre}</Text>
            <Text style={styles.rating}>Rating: {rating}</Text>
        </View>
        
    )
}

const styles = StyleSheet.create({

    card:{
        backgroundColor: '#f2f2f2',
        padding: 20,
        margin: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#dddddd',
    },
    title:{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#222222',
    },
    text:{
        fontSize: 16,
        color: '#555555',
        marginBottom: 5,
    },
    rating:{
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ffcc00',
        marginTop: 10,
    }
})
   
export default MovieCard;