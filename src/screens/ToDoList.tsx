import { FlatList, Image, Keyboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useFetchTodosQuery } from '../apis/appApi'
import { useDispatch, useSelector } from 'react-redux'
import { setTodoData } from '../redux/slices/toDoSlice'
import TodoCards from '../component/TodoCards'
import { RootState } from '../redux/store'
import { TodoType } from '../constant/types/todoTypes'
import { Plus } from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
    useNavigation,
} from '@react-navigation/native'
import { SCREENS } from '../constant/screenName'
import FullPageLoader from '../component/FullPageLoader'
import Searchbar from '../component/Searchbar'
import useDebaunce from '../hooks/useDebaunce'
import { filterTodosBySearch } from '../utils/helps'
import EmptyList from '../component/EmptyList'

const ToDoList = () => {

    const navigation = useNavigation<any>()
    const dispatch = useDispatch()
    const { data: todos, isLoading } = useFetchTodosQuery({ limit: 2 })
    const { bottom } = useSafeAreaInsets()

    const [search, setSearch] = useState('')
    const debouncedSearch = useDebaunce(search, 500)

    const todoList = useSelector((s: RootState) => s?.todos?.todos)

    useEffect(() => {
        if (todos) {
            dispatch(setTodoData(todos))
        }
    }, [todos])

    const handleNavigate = (id?: number, item?: TodoType) => {
        navigation.navigate(SCREENS.TODO_DETAILS, { todoId: id, data: item })
    }

    const filteredTodos = useMemo(() => {

        return filterTodosBySearch(todoList, debouncedSearch)

    }, [todoList, debouncedSearch])

    const renderTodo = useCallback(({ item }: { item: TodoType }) => {
        return (
            <TodoCards
                item={item}
                onPress={() => handleNavigate(item?.id, item)}
                onEditPress={() => handleNavigate(item?.id, item)}
            />
        )
    }, [])


    return (
        <View style={{ flex: 1, padding: 10 }}>
            <FullPageLoader loading={isLoading} />
            <Searchbar
                search={search}
                setSearch={setSearch}
            />
            <FlatList
                data={filteredTodos}
                keyExtractor={(item) => String(item?.id)}
                renderItem={renderTodo}
                contentContainerStyle={{ paddingBottom: bottom + 40 }}
                onScroll={() => Keyboard.dismiss()}
                ListEmptyComponent={() => !isLoading && <EmptyList />}
            />

            <View style={{ position: "absolute", bottom: bottom + 10, right: 20 }}>
                <TouchableOpacity style={{ backgroundColor: "#000", padding: 15, paddingHorizontal: 20, borderRadius: 40, elevation: 8, flexDirection: "row", alignItems: "center", gap: 5 }}
                    onPress={() => handleNavigate()}
                >
                    <Text style={{ color: "#FFF", fontSize: 16 }}>Add Task</Text>
                    <Plus
                        size={20}
                        color="#FFF"
                        strokeWidth={2}
                    />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default ToDoList

const styles = StyleSheet.create({})