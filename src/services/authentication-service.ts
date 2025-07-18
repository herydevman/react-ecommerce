import { AuthRequest } from "../interface/authentication-type";

const apiUrl = "http://localhost:3010/api/auth"

export const AuthenticationService = {
    getUserLogged : async ()=>{
        const response = await fetch(apiUrl+"/me", {
            method: "GET",
            credentials: 'include'
        })
        if(!response){
            return {message: "response is null"}
        }
        const data = await response.json()
        if(!data){
            return {message: "data is null"}
        }
        return data.user
    },

    connect: async (authRequest: AuthRequest)=>{
        const response = await fetch(apiUrl+"/signin", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(authRequest)
        })
        const token = await response.json()
        if(!token) throw new Error("connection failed")
        return token
    },
    logout: async()=>{
        const response = await fetch(apiUrl+'/logout', {
            method: "GET",
            credentials: 'include'
        })
        const r = response.json()
        return r
    }
}