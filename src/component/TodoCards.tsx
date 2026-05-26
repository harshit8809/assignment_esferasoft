import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { memo, useEffect, useState } from 'react'
import { TodoCardProps } from '../constant/types/todoTypes'
import Checkbox from './Checkbox'
import BaseButton from './BaseButton'
import { Edit, Trash } from 'lucide-react-native'
import { COLOR } from '../constant/appColor'
import { useDispatch } from 'react-redux'
import { deleteTodo, isTodoCompeleted } from '../redux/slices/toDoSlice'


const TodoCards = ({ item, onPress, onEditPress }: TodoCardProps) => {
    const dispatch = useDispatch()

    return (
        <Pressable style={styles.todoCard}
            onPress={onPress}
        >
            <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                <Checkbox
                    isChecked={item?.completed}
                    onPress={() =>
                        dispatch(isTodoCompeleted(item.id))
                    }
                    height={18}
                    width={18}
                />
                <Text>{item.title}</Text>
            </View>

            <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
                <BaseButton
                    title={"Delete"}
                    padding={9}
                    onPress={()=>dispatch(deleteTodo(item?.id))}
                    bgColor={COLOR.LIGHT_RED}
                    icon={<Trash size={18}
                        color="#FFF"
                        strokeWidth={2} />}

                    btnContainerStyle={{
                        width: "48%",
                    }}
                />
                <BaseButton
                    title={"Edit"}
                    icon={<Edit size={18}
                        color="#FFF"
                        strokeWidth={2} />}
                    padding={9}
                    onPress={onEditPress}
                    btnContainerStyle={{
                        width: "48%",
                    }}
                />
            </View>

        </Pressable>
    )
}

export default memo(TodoCards)

const styles = StyleSheet.create({
    todoCard: { padding: 20, paddingVertical: 30, margin: 5, borderRadius: 20, borderWidth: 1, borderColor: "#d0d0d0", gap: 30 }
})