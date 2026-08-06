import React, {createContext, useState, useEffect} from 'react'

export const Authcontext = createContext()

export const AuthProvider = ({children}) =>{
    const [role, setRole] = useState("")

    useEffect(()=>{
       const savedRole =  localStorage.getItem("role")
       if(savedRole) setRole(savedRole)
    }, [])

    return (
        <Authcontext.Provider value={{role, setRole}}>
            {children}
        </Authcontext.Provider>
    )

}