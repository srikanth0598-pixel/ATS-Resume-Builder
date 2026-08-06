import  React, {useContext} from 'react'

import { Navigate } from 'react-router-dom'
import { Authcontext } from '../context/authcontext'
import Navbar from './Navbar'
export default function ProtectedRoute({children, allowedrole}){
    const {role} = useContext(Authcontext)
    console.log(role)
    if(!role) return <Navigate to="/login" />
    
    if(!allowedrole.includes(role)) return  <Navigate to="/unauthorized" />

    return (
        <>
         <Navbar />
        {children}
        </>
    )

}