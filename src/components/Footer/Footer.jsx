

import React from 'react'
import {
    FaAndroid,
    FaAppStoreIos,
    FaFacebook,
    FaGoogle,
    FaInstagram,
    FaMapMarker,
    FaMousePointer,
    FaTwitter,
   

} from 'react-icons/fa';
import { MdEmail } from "react-icons/md";
import { MdCall } from "react-icons/md";
const Footer = () => {
  return (
    <div className='bg-white text-black
     dark:bg-black dark:text-white'>
     {/* upper section banner */}
     <div className='bg-yellow-300'>
        <div className="container text-black space-y-4
          text-center py-10 lg:py-14 text-2xl font-bold">
            <p> WE ARE READY TO TAKE YOUR CALL 24 HOURS ,7DAYS! </p>
            <h1 className='text-3xl md:text-5xl font-bold'>(+20) 1159389065</h1>
        </div>
     </div>
           {/* botom section footer */}
     <div className="container grid grid-cols-1 sm:grid-cols-2 
     md:grid-cols-3 py-12 md:gap-20 gap-10">
           {/* first column */}
    <div >
              {/* heading */}
              <div className='space-y-6'>
                <h1 className='text-2xl py-3 font-bold
                 border-b-8 border-yellow-400 uppercase'>About Car</h1>
                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo inventore impedit
                     tempore cum rem architecto aut excepturi repellendus
                      nesciunt autem.</p>
                      {/* social links */}
                      <div className='text-2xl flex text-yellow-300 items-center gap-3
                      '>
                        <FaFacebook/>
                        <FaGoogle/>
                        <FaTwitter/>
                        <FaInstagram/>

                      </div>
              </div>
    </div>
          {/* second column */}
          <div className='space-y-6'>
            <h1 className='text-2xl py-3 font-bold
                 border-b-8 border-yellow-400 uppercase'>Download</h1>
                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed dignissimos, similique
                     ducimus debitis numquam possimus dolor in omnis soluta
                      inventore?</p>
                      <h1 className='text-xl text-yellow-300 gap-4 font-semibold flex items-center'>Android user {" "}
                        <span><FaAndroid className='text-2xl text-black dark:text-white'/></span>
                      </h1>
                      <h1 className='text-xl text-yellow-300 gap-4 font-semibold flex items-center'>Ios user {" "}
                        <span><FaAppStoreIos className='text-2xl text-black dark:text-white'/></span>
                      </h1>
          </div>
           {/* third column */}
          <div className='space-y-6'>
            <h1 className='text-2xl py-3 font-bold
                 border-b-8 border-yellow-400 uppercase'>Contact Us</h1>
                 <div className="flex items-center gap-4">
                    <FaMapMarker className='text-2xl text-yellow-300'/> 123 Street Cairo !
                 </div>
                 <div className="flex items-center gap-4">
                    <MdCall className='text-2xl text-yellow-300'/> (+20) 1159389065
                 </div>
                 <div className="flex items-center gap-4">
                    <MdEmail className='text-2xl text-yellow-300'/> programmermontaser@gmail.com
                 </div>
                 <div className="flex items-center gap-4">
                    <FaMousePointer className='text-2xl text-yellow-300'/> www.flycar.com
                 </div>
                 
          </div>
     </div>
     <div>

     </div>
     <p className=' text-sm
      text-gray-600 text-center
       pt-5 mb-5 border-b-2'>
        <span> 2025 made by Montaser
           Rashwan &copy; All Rights 
           Reserved .</span>
           </p>
    </div>
  )
}

export default Footer