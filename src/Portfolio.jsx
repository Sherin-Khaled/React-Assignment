/*portfolio*/

import React, { useState } from 'react'
import img from './assets/pngwingcom.png'

export default function Portfolio() {

    const[pictures] = useState([
        {id:1,img:img},
        {id:2,img:img},
        {id:3,img:img},
        {id:4,img:img},
        {id:5,img:img},
        {id:6,img:img}
    ])
  return (
    <div className='text-center text-white max-w-full bg-emerald-900 p-40'>
        <h1 className='font-semibold mt-4'>portfolio component</h1>

        <div className='flex items-center my-6'>
            <div className='flex-grow border-t border-white'></div>

            <span className='mx-4  fa-solid fa-star'></span>

            <div className='flex-grow border-t border-white'></div>
        </div>

        <div className='flex flex-wrap'>
           {
            pictures.map(pic => <PicItem pic={pic} key={pic.id}>  </PicItem>)
           }
        </div>
    </div>
  )
}


function PicItem({pic}){
    return <div className='md:w-1/3 sm:w-1 card'>
        <div className=''>
         <img src={pic.img} className='w-full' alt="" />
        </div>

    </div>
}