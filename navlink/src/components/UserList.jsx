import { QueryClient, useQuery } from "@tanstack/react-query";

const queryClient = new QueryClient()

const FetchUser = async () => {

    const response = await fetch("https://jsonplaceholder.typicode/users")
    if (!response.ok) throw new Error("Failed to fetch")
    return response.json

}

const UserList = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["data"],
        queryFn: FetchUser
    })
    if (isLoading) return <h1>Loadingg.....</h1>
    if (isError) return <h1>{error.message}</h1>
    
    return(
        <ul>
            { 
            data.map((v,i)=>{
                return(
                <li key={i} >
                    <strong>Name: {v.username} == Email: {v.email}</strong>
                </li>
                )
            })
            }
        </ul>
    )
}

export default UserList;