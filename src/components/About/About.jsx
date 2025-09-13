"use client"
import React from 'react'
import BgImage from '../../assets/girl.jpg';

import {SlStar} from 'react-icons/sl';
import BannerCard from '../BannerCard/BannerCard';
const bgStyle={
    backgroundImage :`url(${BgImage.src})`,
    backgroundSize : "cover",
    backgroundPosition : "center",
    backgroundRepeat : "no-repeat",
    minHight : "520px",
    width: "100vw",
};

const About = () => {
  return (
    <div style={bgStyle}>
        <div className="text-white bg-black/60 min-h-[520px]
        items-center flex py-10">
            <div className="container">
                {/* header title section */}
                <div className='space-y-3 uppercase
                py-14 text-center'>
                    <p  data-aos="fade-up" 
                      data-aos-delay="300" className='text-2xl text-yellow-400 
                    font-semibold'>We Do Best</p>
                    <h1 data-aos="fade-up" 
                      data-aos-delay="300"
                      className='text-3xl font-bold'
                    >Than You Wish</h1>
                </div>
                {/* card section */}
                <div 
                 data-aos="fade-up" 
                data-aos-delay="500"
                className="grid grid-cols-1 gap-8 
                sm:grid-cols-2 ">
                 <div className="space-y-8">
                    <BannerCard  title={"Fast Booking"}
                    description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
                    icon={<SlStar/>}/>
                    <BannerCard  title={"Fast Booking"}
                    description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
                    icon={<SlStar/>}/>
                 </div>
                 <div className="space-y-8">
                   <BannerCard  title={"Fast Booking"}
                    description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
                    icon={<SlStar/>}/>
                    <BannerCard  title={"Fast Booking"}
                    description={"Lorem ipsum dolor sit amet consectetur adipisicing elit."}
                    icon={<SlStar/>}/>
                 </div>
                 
                </div>
            </div>
        </div>
    </div>
  )
}

export default About