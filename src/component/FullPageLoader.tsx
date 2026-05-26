import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const FullPageLoader = ({ loading }: any) => {

    return (
        <Modal
            animationType='fade'
            transparent={true}
            visible={loading}
        >
            <View style={styles.modalContainer}>
                <ActivityIndicator color={"#FFF"} size="large" />
            </View>
        </Modal>
    )
}

export default FullPageLoader

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 9999,
        ...StyleSheet.absoluteFill,
        elevation: 9999,
    }
})