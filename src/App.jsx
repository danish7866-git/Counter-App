import React, { useState } from 'react'
import Header from './Components/Header'
import Counts from './Components/Counts'
import Buttons from './Components/Buttons'

const App = () => {
  return (
    <div className='body w-screen h-screen flex flex-col items-center justify-around '>
      <Header/>
      <Counts/>
      <Buttons/>
  </div>
  )
}

export default App


