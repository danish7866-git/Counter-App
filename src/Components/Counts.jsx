import React, { useContext, useState } from 'react'
import { countcontext } from '../Context/CountContext'

const Counts = () => {
 const {count,setcount} = useContext(countcontext)
   
  return (
    <div>
      <h1 className='text-[12rem] -mt-10'>{count}</h1>
    </div>
  )
}

export default Counts
