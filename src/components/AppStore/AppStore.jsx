import React from 'react'
import Image from 'next/image';
import CarBooking from '../../assets/carbooking.png';
import AppStoreImg from '../../assets/app_store.png';
import PlayStoreImg from '../../assets/play_store.png'
const AppStore = () => {
  return (
    <div className='bg-white '>
        <div className="container">
            {/* header title section */}
            <div className='space-y-3 uppercase
                py-14 text-center'>
                    <p data-aos="fade-up" className='text-2xl text-yellow-400 
                    font-semibold'>download</p>
                    <h1 data-aos="fade-up" 
                      data-aos-delay="300"
                      className='text-3xl font-bold secondary'
                    >best car services</h1>
                </div>
                {/* card section */}
                <div 
                className='grid grid-cols-1 sm:grid-cols-2
                gap-4 place-items-center'>
                    {/* text content section */}
                  <div
                   data-aos="fade-up" 
                data-aos-delay="500"
                  className='max-w-[400px] mx-auto space-y-8'>
                  <h1 className='text-2xl font-bold primary'>Download car App free from !
                     Get Exciting new offers </h1>
                     <p className='secondary'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                         Consequuntur, nostrum.
                         Quod pariatur animi tempore eum,
                          sint harum similique sit nam.</p>
                          {/* App store logo section  */}
                          <div 
                          className='flex flex-wrap justify-center
                          sm:justify-start items-center'>
                            <a href="#">
                                <Image src={AppStoreImg}
                                alt='' 
                                className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]'
                                />
                            </a>
                            <a href="#">
                                <Image src={PlayStoreImg}
                                alt='' 
                                className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]'
                                />
                            </a>
                          </div>
                  </div>
                  {/* image section */}
                  <div  data-aos="fade-up" 
                data-aos-delay="700">
                    <Image src={CarBooking} alt='' className='max-w-[400px]' />
                  </div>
                </div>
        </div>
    </div>
  )
}

export default AppStore