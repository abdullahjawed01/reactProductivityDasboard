import { useState } from 'react'
import Tasks from './pages/Tasks'
import './App.css'
import { useTheme } from './context/ ThemeContext'

function App() {

  const {theme} = useTheme()
  

  return (
    <>
   <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "bg-slate-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
    <Tasks/>
     </div>
     </>
  
  )
}

export default App
