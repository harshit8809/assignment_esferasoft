import { Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BaseButton from './BaseButton'
import { Check, Cross, X } from 'lucide-react-native'

const ConfirmModal = ({ visible, onClose, onPress }: any) => {

    if (!visible) {
        return null
    }

    return (
        <Modal
            animationType='fade'
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.mainContainer}>

                <View style={styles.container}>

                    <View style={styles.textView}>
                        <Text style={{ fontSize: 18, fontWeight: "600" }}>Are you sure</Text>
                        <Text style={{ fontWeight: "600" }}>Want to delete task ?</Text>
                    </View>


                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <BaseButton
                            icon={<X
                                size={22}
                                color="#FFF"
                                strokeWidth={1}
                            />}
                            bgColor={"#3f5764"}
                            onPress={onClose}

                        />
                        <BaseButton
                            icon={<Check
                                size={22}
                                color="#FFF"
                                strokeWidth={1}
                            />}
                            onPress={onPress}

                        />

                    </View>

                </View>



            </View>

        </Modal>
    )
}

export default ConfirmModal

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.83)',
        alignItems: "center",
        justifyContent: "center"
    },
    container: { backgroundColor: "#FFF", padding: 40, gap: 50, borderRadius: 40, width: "60%" },
    textView: { alignItems: "center", justifyContent: "center" },
})