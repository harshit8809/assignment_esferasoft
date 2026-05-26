import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { COLOR } from '../constant/appColor'

const BaseButton = ({ title, onPress, icon, bgColor = COLOR.PRIMARY, padding = 20, isLoading, btnContainerStyle }: any) => {
    return (
        <TouchableOpacity style={[styles.btnContainer, { backgroundColor: bgColor, padding: padding }, btnContainerStyle]}
            onPress={onPress}
        >
            {isLoading ? <ActivityIndicator size={"small"} color={"#FFF"} /> :
                <>
                    {title && <Text style={styles.title}>{title}</Text>}
                    {icon && icon}
                </>
            }
        </TouchableOpacity>
    )
}

export default BaseButton

const styles = StyleSheet.create({
    btnContainer: { borderRadius: 30, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 10 },
    title: { color: "#FFF", fontSize: 16 }
})