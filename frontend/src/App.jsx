import { useState } from 'react'

import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import { useThemeStore } from './store/useThemeStore'
import { Toaster } from 'react-hot-toast'
 
function App() {
 
    const { theme, setTheme } = useThemeStore();


    
  return (

     <div className='min-h-screen bg-base-200 transition-colors duration-300' data-theme={theme}>
      
       <Navbar/>
    
      <Routes>

          <Route path='/' element={<HomePage/>}/>
          <Route path='/products/:id' element={<ProductPage/>}/>
      </Routes>

      <Toaster/>
     </div>
    
  )
}

export default App
