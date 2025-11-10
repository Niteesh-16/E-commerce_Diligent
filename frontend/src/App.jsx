import { useState } from 'react'

import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import { useThemeStore } from './store/useThemeStore'
import { Toaster } from 'react-hot-toast'
import Login from './pages/Login'
import Register from './pages/Register'
import { useAuthStore } from './store/useAuthStore'
import { useCartStore } from './store/useCartStore'
import CartModal from './components/CartModal'
 
function App() {
 
    const { theme, setTheme } = useThemeStore();
    const { user, fetchMe } = useAuthStore();
    const { initRealtime, fetchCart } = useCartStore();

    useEffect(() => {
      fetchMe();
    }, []);

    useEffect(() => {
      if (user) {
        initRealtime();
        fetchCart();
      }
    }, [user]);


    
  return (

     <div className='min-h-screen bg-base-200 transition-colors duration-300' data-theme={theme}>
      
       <Navbar/>
       <CartModal/>
    
      <Routes>

          <Route path='/' element={<HomePage/>}/>
          <Route path='/products/:id' element={<ProductPage/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
      </Routes>

      <Toaster/>
     </div>
    
  )
}

export default App
