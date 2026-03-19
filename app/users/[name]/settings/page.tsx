"use client";

import { useParams } from "next/navigation";

export default function UserSettings(){
    const params= useParams();
    // console.log(params)
    return (
        <>
        <div>User Settings of {params.name}</div>
        </>
    )
}