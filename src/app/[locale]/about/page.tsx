"use client"

import { useDeleteTodosMutation, useGetTodosQuery } from "@/src/api/todo"
import { IData } from "@/src/types/todo"

export default function HomePage() {
    const { data, isFetching, isLoading,refetch } = useGetTodosQuery(null)
    const [deleteUser] = useDeleteTodosMutation()



    return <div>
        <h1>
            {
                data?.data?.map((e: IData) => {
                    return <div>
                        <h1>{e.name}</h1>
                        <h1>{e.description}</h1>
                        <button className="border p-3 rounded bg-red-500" onClick={()=>{deleteUser(e.id),refetch()}}>delete</button>
                    </div>
                })
            }

        </h1>;
    </div>
}