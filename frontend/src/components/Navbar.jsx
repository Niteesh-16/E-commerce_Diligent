import React from 'react'

import { useResolvedPath } from 'react-router-dom'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingCartIcon, ShoppingBagIcon } from 'lucide-react'
import ThemeSelector from './ThemeSelector'
import { useThemeStore } from '../store/useThemeStore'
import { useCartStore } from '../store/useCartStore'
import { useAuthStore } from '../store/useAuthStore'

export default function Navbar() {
    const {pathname}= useLocation();
    const isHomePage=pathname === '/';
    const { count } = useCartStore();
    const { user, logout } = useAuthStore();

  return (
    
      <div className='bg-base-100/80 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto'>
            <div className='navbar px-4 min-h-[4rem] justify-between'>
                
                <div className="flex-1 lg:flex-none">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2">
                <ShoppingCartIcon className="size-9 text-primary" />
                <span
                  className="font-semibold font-mono tracking-widest text-2xl 
                    bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary"
                >
                  KEWPZSTORE
                </span>
              </div>
            </Link>
          </div>

            {/* Right section */}
            <div className='flex items-center gap-4'>
                <ThemeSelector/>
            <div className="indicator">
              <div
                className="p-2 rounded-full hover:bg-base-200 transition-colors cursor-pointer"
                onClick={() => {
                  // fetch latest cart and open modal
                  try { useCartStore.getState().fetchCart(); } catch {}
                  const dlg = document.getElementById('cart_modal');
                  if (dlg && dlg.showModal) dlg.showModal();
                }}
              >
                <ShoppingBagIcon className="size-5" />
                {count > 0 && (
                  <span className="badge badge-sm badge-primary indicator-item">
                    {count}
                  </span>
                )}
              </div>
            </div>
            {!user ? (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn btn-sm">Login</Link>
                <Link to="/register" className="btn btn-sm btn-primary">Register</Link>
              </div>
            ) : (
              <button className="btn btn-sm" onClick={logout}>Logout</button>
            )}
            </div>
           
           
           
            </div>
        </div>
    </div>
  )
}
