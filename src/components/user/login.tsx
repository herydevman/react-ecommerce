import { Box, Button, TextField } from "@mui/material"
import { useState } from "react"
import { useAuth } from "../../context/AuthContext"

type LoginProps = {
    toRegister: (toggle: boolean)=>void
}

export const LoginComponent = ({toRegister}: LoginProps)=>{
    const [ formLogin, setFormLogin ] = useState<{email: string, password: string}>({
        email: "",
        password: ""
    })

    const { login } = useAuth()

    function handleChange(e: React.ChangeEvent<HTMLInputElement>){
        setFormLogin({...formLogin, [e.target.name]: e.target.value})
    }

    

    async function connect(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        login(formLogin.email, formLogin.password)
    }
    
    return(
        <div className="flex flex-col items-center m-auto mt-16">
            <h1 className="text-4xl py-6">Connect with your account</h1>
            <Box 
                className="flex flex-col gap-8 px-4 sm:px-0 w-full sm:w-1/2 md:w-1/3"
                component="form" 
                onSubmit={connect}>
                <TextField
                    type="text"
                    name="email"
                    label="email"
                    required
                    onChange={handleChange}
                >

                </TextField>
                <TextField
                    type="password"
                    name="password"
                    label="password"
                    required
                    onChange={handleChange}
                >
                    
                </TextField>
                <div className="flex items-center m-auto gap-6">
                    <Button type="submit" className="!text-white !p-3 !bg-purple-800" onClick={()=>connect}>connect</Button>
                    or
                    <Button className="!p-3 !lowercase !text-green-800" onClick={()=>toRegister(true)}>register</Button>
                </div>
            </Box>
        </div>
    )
}