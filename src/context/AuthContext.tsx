// AuthContext.jsx
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { PAYLOAD } from "../interface/user-payload";
import { AuthenticationService } from "../services/authentication-service";
import { AuthRequest } from "../interface/authentication-type";

type AuthContextType = { 
    user: PAYLOAD | null,
    login: (email: string, password: string)=>void,
    logout: ()=>void
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children } : {children: ReactNode}) {
  const [user, setUser] = useState<PAYLOAD | null>(null); // user = { name, role, token, etc. }

  const login = async(email: string, password: string) => {
    const authRequest : AuthRequest = { email, password}
    const response = await  AuthenticationService.connect(authRequest)
    if(!response) throw new Error("login failed")
    AuthenticationService.getUserLogged().then(data => setUser(data))
    
    };
  const logout = async() => {
    await AuthenticationService.logout()
    setUser(null)
    console.log(user, "fsldkf")
    };

  useEffect(()=>{
    AuthenticationService.getUserLogged().then(data => setUser(data))
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
    const context = useContext(AuthContext)
    if(!context) throw new Error("Login authentication is not reachable")

    return context
}
