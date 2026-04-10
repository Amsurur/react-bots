"use client"
import { useGetTodosIDQuery } from "@/src/api/todo";
import Image from "next/image";
import { useParams } from "next/navigation";



export default function HomePage() {

    const { id } = useParams()
    const { data } = useGetTodosIDQuery(id)


    return <div>
        {data?.data?.name}
        {data?.data?.images?.map((e) => {
            return <img src={"http://37.27.29.18:8001/images/" + e.imageName} />
        })}
    </div >
}
