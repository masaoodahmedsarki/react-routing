import { useParams } from "react-router"

export const UserDetails = ()=>{
    const {id} = useParams
    return(
        <div>
        <h1>Select user ID: {id} </h1>
        </div>
    )
}