// CLIENT SIDE RENDERING (using fetch and useEffect) and (using SWR)

"use client"

import useSWR from "swr";
import { useState, useEffect, JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react";

const User=()=>{

    const fetcher = (url: string | URL | Request) => fetch(url).then(res => res.json());
    const { data, error, isLoading } = useSWR(
    "https://dummyjson.com/users",
    fetcher
    );

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error</div>;

    // const [users, setUsers]= useState([]);

    // useEffect(()=>{
    //     const fetchUsers=async()=>{
    //     const data= await fetch("https://dummyjson.com/users");
    //     const usersData= await data.json();
    //     setUsers(usersData.users)
    // } 
    //     fetchUsers();
    // },[])

    return(
        <>
        <div>
            {/* {users.map((user)=><li key={user.id}>{user.firstName}</li>)} */}
            <div>{data.users.map((user: { id: Key | null | undefined; firstName: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => <li key={user.id}>{user.firstName}</li>)}</div>
        </div>
        </>
    )
}
export default User;