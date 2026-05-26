import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const EmptyList = () => {
    return (
        <View style={styles.container}><Image source={require("../assets/image/emptyList.jpg")} style={{ height: 400, width: "100%" }} />
        <Text style={styles.text}>No Data Found!</Text>
        </View>
    )
}

export default EmptyList

const styles = StyleSheet.create({
    container: {alignItems: "center", justifyContent: "center"},
    text: {marginTop: 30, fontSize: 20, fontWeight: "300"}
})