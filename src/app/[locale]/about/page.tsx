"use client"

import { useDeleteTodosMutation, useGetTodosQuery } from "@/src/api/todo"
import { IData } from "@/src/types/todo"
import Link from "next/link"

export default function HomePage() {
    const { data, isFetching, isLoading, refetch } = useGetTodosQuery(null)
    const [deleteUser] = useDeleteTodosMutation()



    return <div>
        <h1>
            {
                data?.data?.map((e: IData) => {
                    return <div>
                        <h1>{e.name}</h1>
                        <h1>{e.description}</h1>
                        <button className="border p-3 rounded bg-red-500" onClick={() => { deleteUser(e.id) }}>delete</button>
                        <Link href={`/todo/${e.id}`}>
                        <button>info</button>
                        </Link>
                    </div>
                })
            }

        </h1>;
    </div>
}