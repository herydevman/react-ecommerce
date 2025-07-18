import { createContext, ReactNode, useContext, useState } from "react"

type ThemeContextType = {
    theme: string,
    setTheme: (theme: 'light' | 'dark')=>void
}

export const CustomThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const CustomThemeProvider = ({children}: {children: ReactNode})=>{

    const [ theme, setTheme ] = useState<'light' | 'dark'>('light')


    
    return (
        <CustomThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </CustomThemeContext.Provider>
    )
}

export const useCustomContext = ()=> {
    const context = useContext(CustomThemeContext)
    if(!context){
        throw new Error("le theme context n'est pas disponible sur ce component")
    }

    return context
}