import React from 'react'
import Navbar from './Nav'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

export default function Layout({changeTheme , theme})  {
  
    return (
      <div className='flex flex-col min-h-4 dark:bg-gray-900 dark:text-white'>
        {/* NAVBAR */}
      <nav className=" bg-gray-100 dark:bg-gray-800 w-full">
          <Navbar className='' changeTheme={changeTheme} theme={theme}/>
        </nav>

        {/* MAIN CONTENT */}
      <main className=" flex-grow w-full">
        <Outlet/>
      </main>

        {/* FOOTER */}
      <footer className="w-full bg-gray-100 dark:bg-gray-800">
          <Footer/>
      </footer>
      </div>
    )
  
}
