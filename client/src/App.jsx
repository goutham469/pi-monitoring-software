import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from '../utils/router'

function App() {
  return (
    <div 
    // className="bg-stone-900 text-white h-[100vh] flex justify-center"
    >
      <div>
        <RouterProvider router={router}/>
      </div>
    </div>
  )
}

export default App