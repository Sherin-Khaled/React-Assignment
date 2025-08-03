/*nav*/

import React from 'react';
import { NavLink , Link } from 'react-router-dom';



export default function Navbar() {
  return ( 

<nav className='bg-[#2c3e50] dark:bg-gray-800 text-white'>
   <div className='  flex justify-between items-center p-6'>
     <Link to={'/'}><h1 className='font-bold'>START FRAMEWORK</h1></Link> 
      <ul className='list-unstyled flex gap-3 '>
         <li>
          <Link to='/'>Home</Link>
         </li>
         <li>
          <Link to='/about'>About</Link>
         </li>
         <li>
          <Link to='/contact'>Contact</Link>
         </li>
         <li>
          <Link to='/portfolio'>Portfolio</Link>
         </li>
      </ul>
   </div>
</nav>
  );
}
