import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Menu from './MenuBar'


const menubutton=[ { label: "Home", path: "/" },
  { label: "Products", path: "/products" }]


const Navbar = () => {
  return (
    <div className='h-[10vh] mx-auto mt-3 w-[90vw] flex justify-between px-4 text-2xl text-white items-center gap-6 bg-black ' >
     {menubutton.map((item)=><Menu key={item.path} to={item.path} title={item.label} />
        )}
  
    </div>
  )
}

 

export default Navbar
