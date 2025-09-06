import React from 'react'
import { HashLoader } from 'react-spinners'

export default function Loader() {
  return (
    <div className='h-screen flex items-center justify-center'>
      <HashLoader color='#00a6f4'/>
    </div>
  )
}
