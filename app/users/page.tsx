"use client"
import { useEffect, useState } from "react"

const Todo =()=>{
    const [title, completed] = useState([])
    const url ="https://jsonplaceholder.typicode.com/todos";   

    useEffect(()=>{
        const fetchUser = async() =>{
            const res = await fetch (url);
            const data = await res.json()
            console.log(data) // debug ว่าข้อมูลส่งมาได้จริง
            completed(data);
        };
        fetchUser();
    },[]);

    return (
        <ul>
           {title.map((todo)=>(<li key={todo.id}>{todo.title}</li>))}
        </ul>
    )
}

const User = () => {
    const [users, setUsers] = useState([])
    const url ="https://jsonplaceholder.typicode.com/users";

    useEffect(()=>{
        const fetchUser = async() =>{
            const res = await fetch (url);
            const data = await res.json()
            console.log(data) // debug ว่าข้อมูลส่งมาได้จริง
            setUsers(data);
        };
        fetchUser();
    },[]);

    return (
        <ul>
           {users.map((user)=>(<li key={user.id}>{user.name}</li>))}
        </ul>
    )

}

const UserPage = () => {
  return (
    <>  
        <h1 className="bg-blue-300 rounded-xl p-2 text-3xl ">Users</h1>
        <User></User> <br></br>
        <h1 className="bg-red-300 rounded-xl p-2 text-3xl ">Todos</h1>
        <Todo></Todo>
    </>
  )
}
export default UserPage