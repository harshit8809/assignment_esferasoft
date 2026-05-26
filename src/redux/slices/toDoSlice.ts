import { createSlice } from "@reduxjs/toolkit"

const initialState: any = {
    todos: [],
}

const toDoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        setTodoData: (state, action) => {
            state.todos = action.payload
        },

        addTask: (state, action) => {
            state.todos.unshift(action.payload)
        },

        isTodoCompeleted: (state, action) => {
            const todoId = action.payload
            state.todos = state.todos.map((todo: any) => {

                if (todo.id === todoId) {
                    return {
                        ...todo,
                        completed: !todo.completed,
                    }
                }

                return todo
            })
        },

        updateTodo: (state, action) => {
            const updatedTodo = action.payload
            state.todos = state.todos.map((todo: any) =>
                todo.id === updatedTodo.id
                    ? updatedTodo
                    : todo
            )
        },

        deleteTodo: (state, action) => {
            const todoId = action.payload
            state.todos = state.todos.filter(
                (todo: any) => todo.id !== todoId
            )
        }
    }
})

export const { setTodoData, addTask, isTodoCompeleted, updateTodo, deleteTodo } = toDoSlice.actions

export default toDoSlice.reducer

