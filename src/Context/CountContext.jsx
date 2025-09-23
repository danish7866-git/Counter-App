import React, { createContext, useState } from 'react'

export const countcontext = createContext()

const Wrapper = ({children}) => {
    const [count, setcount] = useState(0)
  return (
    <countcontext.Provider value={{count,setcount}}>
      {children}
    </countcontext.Provider>
  )
}

export default Wrapper
