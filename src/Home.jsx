import React from 'react'
import img from './assets/pngwingcom.png'

export default function Home2() {
  return (
    <div className='text-center text-white  bg-emerald-800 p-20'>
        <img src={img} className='w-100 mx-auto' alt="" />

        <h1 className='font-semibold mt-4'>START FRAMEWORK</h1>

        <div className='flex items-center my-6'>
            <div className='flex-grow border-t border-white'></div>

            <span className='mx-4  fa-solid fa-star'></span>

            <div className='flex-grow border-t border-white'></div>
        </div>

        <p className=''>Graphic Artist - Web Designer - Illustrator</p>
        
    </div>
  )
}
