import { useEffect, useState } from "react"
import Header from "./Header"
import { NavLink } from "react-router"

const Users = ()=>{
    const [Data,setData] = useState([])
    useEffect(()=>{
        let arr = [
            {
                id:1,
                name:"Masood"
            },
            {
                id:2,
                name:"Khan"
            },
            {
                id:3,
                name:"Dev"
            },
        ]

        setData(arr)
    },[])
    return(
        <>
        <Header/>
        {
            Data.map((v,i)=>{
                return(
                <NavLink to={`/user/${v.id}`}>
                <h1>{v.id}</h1>
                <h2>{v.name}</h2>
                </NavLink>
                )
            })
        }
        </>
    )
}

export default Users