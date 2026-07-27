import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

const MainLayout = () => {
  return (
    <div className='p-4 flex flex-col relative'>
      <Navbar />
      <Outlet/>
    </div>
  )
}

export default MainLayout
