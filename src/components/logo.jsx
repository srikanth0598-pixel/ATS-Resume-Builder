import React from 'react'
import logo from './../assets/atslogo.png'
import logo2 from './../assets/logowhite.png'
const Logo = ({white}) => {
    return (
        white ? <img src={logo} width={100} /> : <img src={logo2} width={100} />
    )
}

export default Logo;