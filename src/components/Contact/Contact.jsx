
import React from 'react'

const Contact = () => {
  return (
    <div className='bg-yellow-300 text-black
     sm:min-h-[600px] sm:grid place-items-center 
     pt-14 duration-300 pb-10 sm:pb-0'>
        <div className="container">
       <div className="grid grid-cols-2">
        {/* left text content section  */}
        <div className='space-y-6 pb-4 sm:p-6'>
            <h1 data-aos="fade-up"  className='text-2xl font-bold sm:text-3xl'>Best in city</h1>
            <h1 data-aos="fade-up"  className='text-3xl font-bold sm:text-4xl'>Trusted car services in cairo</h1>
            <p data-aos="fade-up" className='leading-8 tracking-wide'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                 Labore quisquam, odit et quia soluta consectetur
                 asperiores praesentium similique aspernatur sint
                 </p>
                 <button
                 data-aos='fade-up' 
                 data-aos-offset='0'
                 data-aos-delay='600'
                 className='bg-black text-white px-4 py-2 rounded-lg'>Book Now</button>
        </div>
        {/* right side form section  */}
        <div data-aos='fade' className='mt-10'>
            <div className='w-full md:max-w-[350px] mx-auto'>
                <h1 className='upercase text-2xl text-white bg-black px-5 py-3'>
                 book a car
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2
                bg-white p-5 gap-x-2">
                    <input type="text"
                    className='inputField'
                    name=''
                    id=''
                    placeholder='Name'
                    />
                       <input type="text"
                    className='inputField'
                    name=''
                    id=''
                    placeholder='Phone'
                    />
                    <input type="text"
                    className='inputField'
                    name=''
                    id=''
                    placeholder='Start'
                    />
                    <input type="text"
                    className='inputField'
                    name=''
                    id=''
                    placeholder='End'
                    />
                    <input type="text"
                    className='inputField col-span-2'
                    name=''
                    id=''
                    placeholder='Choose vehicle'
                    />
                    <button className='col-span-2 bg-black w-full
                    rounded-lg mt-6 py-2 px-4 text-white'>Book Now</button>
                </div>
            </div>
        </div>
       </div>
        </div>
    </div>
  )
}

export default Contact