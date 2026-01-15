import React, { useState, useEffect } from 'react';
import {
    FlatList,
    StatusBar,
    Text,
    TextInput,
    View,
    StyleSheet
} from 'react-native';

const App = () => {
    const [pets, setPets] = useState([]);
    const [allPets, setAllPets] = useState([]);

    useEffect(() => {
        const url = "https://onlinepetappwebservice.onrender.com/allpets";

        fetch(url)
            .then(response => response.json())
            .then(json => {
                setPets(json);
                setAllPets(json);
            })
            .catch(error => console.log(error));
    }, []);

    const filterPets = (text) => {
        if (text !== "") {
            const filtered = allPets.filter(pet =>
                pet.pet_name.toLowerCase().includes(text.toLowerCase())
            );
            setPets(filtered);
        } else {
            setPets(allPets);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.petName}>{item.pet_name}</Text>
            <Text style={styles.petType}>Type: {item.pet_type}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar />

            <Text style={styles.title}>Pet List</Text>

            <TextInput
                style={styles.searchBar}
                placeholder="Search pet name..."
                onChangeText={filterPets}
            />

            <FlatList
                data={pets}
                renderItem={renderItem}
                keyExtractor={(item) => item.pet_id.toString()}
            />
        </View>
    );
};

export default App;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10
    },
    searchBar: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 15
    },
    card: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 12,
        marginBottom: 10
    },
    petName: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    petType: {
        fontSize: 14,
        color: '#555'
    }
});
