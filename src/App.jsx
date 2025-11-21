import React, { useState } from 'react';
import './App.css'
import Table from './Table'
import Filter from './Filter'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="w-full flex justify-center">
      <div className="w-full max-w-6xl"><Filter/></div>
    </div>
   
    <div className="w-full flex justify-center mt-4">
      <div className="w-full max-w-6xl"><Table /></div>
    </div>  
    
      
    </>
  )
}

export default App
