import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useAddTaskMutation, useDeleteTaskMutation, useUpdateTaskMutation } from '../apis/appApi'
import BaseButton from '../component/BaseButton'
import Checkbox from '../component/Checkbox'
import { Trash } from 'lucide-react-native'
import { useDispatch } from 'react-redux'
import { addTask, deleteTodo, updateTodo } from '../redux/slices/toDoSlice'
import ConfirmModal from '../component/ConfirmModal'

const ToDoDetails = ({ route, navigation }: any) => {
    const { data: params } = route?.params || {}

    const [task, setTask] = useState('')
    const [isCheckBox, setIsCheckBox] = useState(false)
    const [deleteModal, setDeleteModal] = useState(false)

    const dispatch = useDispatch()

    const [updateTask] = useUpdateTaskMutation()
    const [addTodo, { isLoading }] = useAddTaskMutation()
    const [deleteTask] = useDeleteTaskMutation()


    useEffect(() => {
        if (params) {

            setTask(params?.title || '')

            setIsCheckBox(
                params?.completed || false
            )
        }
    }, [])

    const handleAction = async () => {
        if (!task.trim()) {
            return
        }

        // const dataToSend = {
        //     id: todoId || params?.id,
        //     title: task,
        //     completed: isCheckBox,
        // }
        // dispatch(updateTodo(dataToSend))
        // navigation.goBack()

        try {
            if (params?.id) {

                const dataToSend = {
                    ...params,
                    title: task,
                    completed: isCheckBox,
                }
                dispatch(updateTodo(dataToSend))
                navigation.goBack()

                // const resp = await updateTask({
                //     id: todoId || params?.id,
                //     body: dataToSend
                // }).unwrap()

            } else {
                const body = {
                    title: task,
                    completed: false
                }
                const resp = await addTodo(body).unwrap()
                console.log("resp ->", resp)

                dispatch(addTask({ ...resp, id: Date.now() }))
                navigation.goBack()

            }
        } catch (e) {
            console.log("e ->", e)
        }
    }

    const handleDelete = async () => {
        try {
            // const resp = await deleteTask(todoId).unwrap()
            dispatch(deleteTodo(params?.id))
            setDeleteModal(false)
            navigation.goBack()

            // console.log("add resp ->", resp)
        } catch (e) {
            console.log("e ->", e)
            setDeleteModal(false)
        }
    }

    return (
        <View style={{ padding: 20 }}>
            {/* <FullPageLoader loading={isLoading} /> */}
            <View style={{ borderRadius: 40, borderWidth: 1, borderColor: "#d0d0d0", padding: 30 }}>
                <TextInput placeholder='Enter task' value={task} onChangeText={setTask}
                    style={{ backgroundColor: "#d0d0d0", padding: 20, borderRadius: 20, marginBottom: 10 }}
                    multiline
                />

                {params?.id &&
                    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 30, left: 10 }}>
                        <Checkbox
                            isChecked={isCheckBox}
                            onPress={() => setIsCheckBox(!isCheckBox)}
                            height={18}
                            width={18}
                        />
                        <Text> Completed</Text>
                    </View>
                }


                <View
                    style={{ flexDirection: "row" }}
                >

                    <BaseButton
                        title={params?.id ? "Update" : "Add Task"}
                        padding={15}
                        btnContainerStyle={{ flex: 1, marginRight: 10 }}
                        onPress={handleAction}
                        isLoading={isLoading}
                    />

                    {params?.id &&
                        <BaseButton
                            // onPress={handleDelete}
                            onPress={() => setDeleteModal(true)}
                            icon={<Trash size={18}
                                color="#FFF"
                                strokeWidth={2} />}
                        />
                    }

                </View>
            </View>


            <ConfirmModal
                visible={deleteModal}
                onPress={handleDelete}
                onClose={() => setDeleteModal(false)}
            />
        </View>
    )
}

export default ToDoDetails

const styles = StyleSheet.create({})