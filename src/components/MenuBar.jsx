import React from 'react'
import { NavLink } from 'react-router-dom'

const menu = ({ to, title }) => {
  return (
    <NavLink className={({isActive})=>isActive?'text-blue-500':''} to={to} >
      {title}
    </NavLink>
  )  
}

export default menu
