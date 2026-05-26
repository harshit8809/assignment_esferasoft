import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

const Searchbar = ({ search, setSearch }: any) => {
    return (
        <View>
            <TextInput
                placeholder="Search..."
                value={search}
                onChangeText={setSearch}
                style={styles.input}
                placeholderTextColor="#999"
            />
        </View>
    )
}

export default Searchbar

const styles = StyleSheet.create({
    input: {
        height: 52,
        backgroundColor: '#fff',
        borderRadius: 14,
        paddingHorizontal: 16,
        fontSize: 15,
        color: '#111',
        borderWidth: 1,
        borderColor: '#EEE',
        marginBottom: 5,
        elevation: 10
    },
})