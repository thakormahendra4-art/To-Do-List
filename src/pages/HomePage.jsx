import React from 'react'
import Listgride from '../components/Listgride'
import InputText from '../components/InputText'

const HomePage = () => {
  return (
    <div className='flex flex-col gap-3 mt-23'>
        <InputText/>
        <Listgride className='mt-30'/>
    </div>
  )
}

export default HomePage
