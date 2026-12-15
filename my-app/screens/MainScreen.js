import React from 'react';
import { View, Text,Button,StyleSheet } from 'react-native';
import MovieCard from '../components/MovieCard';

function MainScreen({navigation}) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Hello from MainScreen</Text>

            <MovieCard
                title="Interstellar"
                year={2014}
                genre="Sci-Fi"
                rating={8.7}
            />

            <MovieCard
                title="Into the wild"
                year={2010}
                genre="Sci-Fi"
                rating={9.1}
            />

            <MovieCard
                title="The dark knight"
                year={2008}
                genre="Action"
                rating={9.0}
            />

            <Button
             title="Go to MainScreen3"
              onPress={() => navigation.navigate('MainScreen3')}
/>
              
            <Button
    title="Go to MainScreen2"
    onPress={() => navigation.navigate('MainScreen2')}
/>

            <Button title="go to DonjeScreen"
                onPress={() => navigation.navigate('DonjeScreen')}
            />
            <Button title="go to ResaScreen"
                onPress={() => navigation.navigate('ResaScreen')}
            />

          


        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 10,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 15,
    },
});

export default MainScreen;