/*contact*/

import React from 'react'

export default function Contact2() {
  return (
    <div className='text-white text-center bg-emerald-900 p-40'>
        {/**Headline */}
        <h1 className='font-semibold mt-4'>Contact Section</h1>
        {/**Star line */}
        <div className='flex items-center my-6'>
            <div className='flex-grow border-t border-white'></div>

            <span className='mx-4  fa-solid fa-star'></span>

            <div className='flex-grow border-t border-white'></div>
        </div>
        <form action="">
            <input type="text" className='w-full border-b mb-3 border-gray-500 rounded-2xl p-2.5 text-white' placeholder='userName'/>
            <input type="number" className='w-full border-b mb-3 border-gray-500 rounded-2xl p-2.5 text-white' placeholder='userAge'/>
            <input type="email" className='w-full border-b mb-3 border-gray-500 rounded-2xl p-2.5 text-white' placeholder='userEmail'/>
            <input type="password" className='w-full border-b mb-3 border-gray-500 rounded-2xl p-2.5 text-white' placeholder='userPassword'/>
            <button className='rounded  text-white mb-3 ' type='submit' style={{ backgroundColor: '#064e3b' }}>Send Message</button>
        </form>
    </div>
  )
}
