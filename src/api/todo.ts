import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { IData, IResponse, IResponseById } from '../types/todo'


// Define a service using a base URL and expected endpoints
export const TodoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://37.27.29.18:8001' }),
  tagTypes: ["Todo", "TodoById"],
  endpoints: (build) => ({
    getTodos: build.query<IResponse, null>({
      query: () => `/api/to-dos`,
      providesTags: ["Todo"]
    }),
    getTodosID: build.query<IResponseById, any>({
      query: (id) => `/api/to-dos/${id}`,
      providesTags: ["TodoById"]
    }),
    deleteTodos: build.mutation<any, number>({
      query: (id) => ({
        url: `/api/to-dos?id=${id}`,
        method: 'DELETE',

      }),
      invalidatesTags: ['Todo'],

    }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetTodosIDQuery, useGetTodosQuery, useDeleteTodosMutation } = TodoApi