
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const appApis = createApi({
    reducerPath: 'appApis',

    baseQuery: fetchBaseQuery({
        baseUrl: "https://jsonplaceholder.typicode.com",
    }),

    endpoints: builder => ({
        fetchTodos: builder.query({
            query: ({ limit = 0 }) => ({
                url: `/todos?_limit=${limit}`,
                method: "GET"
            })
        }),

        fetchTodoById: builder.query({
            query: (id) => ({
                url: `/todos/${id}`
            })
        }),

        addTask: builder.mutation({
            query: (body) => ({
                url: `/todos`,
                method: "POST",
                body: body
            })
        }),

        updateTask: builder.mutation({
            query: ({ id, body }) => ({
                url: `/todos/${id}`,
                method: "PUT",
                body,
            })
        }),

        deleteTask: builder.mutation({
            query: (id) => ({
                url: `/todos/${id}`,
                method: "DELETE"
            })
        })
    })
})

export const { useFetchTodosQuery, useFetchTodoByIdQuery, useAddTaskMutation, useUpdateTaskMutation, useDeleteTaskMutation } = appApis