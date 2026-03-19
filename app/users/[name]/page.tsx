"use client"

import { useParams, useRouter } from "next/navigation"

export default function User(){
    const router= useRouter()
    const params= useParams();
    console.log("Params", params)
    return (
    <>
    <div>User is {params.name}</div>
    <button onClick={()=>router.push(`/user/${params.name}/settings`)}>Open Settings Page</button>
    <button onClick={()=>router.push("/")}>Go to Home</button>
    </>
    )
        
}