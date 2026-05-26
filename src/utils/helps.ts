import { TodoType } from "../constant/types/todoTypes"

export const filterTodosBySearch = (
    todos: TodoType[],
    search: string,
) => {

    if (!search.trim()) {
        return todos
    }

    return todos.filter(todo =>
        todo?.title
            ?.toLowerCase()
            ?.includes(search.toLowerCase())
    )
}