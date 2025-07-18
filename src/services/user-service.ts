import { UserInterface } from "../interface/user-type"

const apiUrl = "http://localhost:3010/api/users"
export const UserService = {
   saveUser: async(user: UserInterface)=>{
    const response = await fetch(apiUrl, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(user)
    })
    const data = await response.json()
    return data
   },
   getAllUsers: async (): Promise<UserInterface[]>=>{
      const response = await fetch(apiUrl)
      const data = await response.json() as UserInterface[]
      return data
   }
}