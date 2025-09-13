import React from 'react'
import yellowCap from '../../assets/3-car.png';
import bgCity from '../../assets/city.jpg';
import Image from 'next/image';
const bgStyle={
  backgroundImage:`url(${bgCity.src})`,
  backgroundize: "cover",
  backgroundPosition:"center",
  backgroundRepeat:"no-repeat",
  hight:"520px",
  width:"100vw",
};
export const Hero = () => {
  return (
    <div style={bgStyle}>
      <div className='dark:bg-black/60 bg-white/60 
       dark:text-white
       duration-300 h-[420px] flex'>
        <div className="container grid
         grid-cols-1 place-items-center">
          {/* text content section */}
          <div className='text-center space-y-5 py-14'>
            <p
             data-aos="fade-up" className='text-3xl primary font-semibold uppercase'>Book car now</p>
            <h1 
             data-aos="fade-up"
             data-aos-delay="600" className='text-4xl md:text-6xl font-bold secondary'>(+20) 1159389065</h1>
            <p data-aos="fade-up"
             data-aos-delay="1000"
             className='tracking-[8px] text-base sm:text-xl font-semibold primary'
            >www.yourdomain.com</p>
          </div>
          {/* image content section */}
          <div data-aos="zoom-in-right"
           data-aos-delay="1000"
          >
            <Image src={yellowCap} alt="yellow car"
            className='max-h-[360px] min-w-[450px] sm:scale-125
             translate-y-10 sm:translate-y-0 sm:w-[350px] mt-[-25%]'
             />
          </div>
        </div>
      </div>
    </div>
  )
}
