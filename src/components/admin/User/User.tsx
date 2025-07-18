import { useEffect, useState } from "react"
import { UserInterface } from "../../../interface/user-type"
import { UserService } from "../../../services/user-service"

export function UserAdminComponent() {
    const [ users, setUsers ] = useState<UserInterface[]>([])

    useEffect(()=>{
        UserService.getAllUsers().then(data=> setUsers(data))
    }, [])
    return (
    <ul>
        {users && users.length > 0 && users.map((user)=>(
            <li key={user.email}>{user.name}</li>
        ))}
    </ul>
  )
}
