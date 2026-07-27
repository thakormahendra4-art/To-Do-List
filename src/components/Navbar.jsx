import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className='fixed left-4  flex items-center justify-between p-4 bg-pink-200 rounded-lg w-[98%]'>
      <h1 className='text-xl font-bold'>To Do List</h1>
      <div className='flex gap-3'>
        <NavLink to={"/"} className='px-3 py-2 bg-green-500 rounded-lg text-white active:scale-95'>Create New</NavLink>
        <NavLink to={"/collection"} className='px-3 py-2 bg-red-500 rounded-lg text-white active:scale-95'>Favourite</NavLink>
      </div>
    </div>
  )
}

export default Navbar
