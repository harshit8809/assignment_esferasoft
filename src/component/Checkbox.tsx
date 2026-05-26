import { StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { CheckBoxProps } from '../constant/types/todoTypes'
import { Check } from 'lucide-react-native'
import { COLOR } from '../constant/appColor'

const Checkbox = ({ onPress, isChecked, height = 24, width = 24 }: CheckBoxProps) => {
    return (
        <TouchableOpacity
            style={[
                styles.CheckBoxContainer,
                { backgroundColor: isChecked ? COLOR.PRIMARY : "#FFF", borderWidth: isChecked ? 0 : 1, height, width, borderRadius: 5 },
            ]}
            onPress={onPress}
        >
            {isChecked && <Check size={18}
                color="#FFF"
                strokeWidth={2} />
            }
        </TouchableOpacity>
    )
}

export default Checkbox

const styles = StyleSheet.create({
    CheckBoxContainer: {
        borderColor: "gray",
        alignItems: "center",
        justifyContent: "center",
    }
})