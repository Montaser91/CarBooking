import React from 'react'
import Slider from 'react-slick'
import BgImage from '../../assets/testimonial.png'
const bgStyle={
    backgroundImage :`url(${BgImage.src})`,
    backgroundSize : "auto",
    backgroundPosition : "center",
    backgroundRepeat : "repeat",
    
};
const TestimonoalData=[
    {
        id:1,
        name:"Sara Gad",
        text:"Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        img:"https://images.pexels.com/photos/5257554/pexels-photo-5257554.jpeg"
    },
      {
        id:2,
        name:"Ali",
        text:"Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        img:"https://images.pexels.com/photos/6999225/pexels-photo-6999225.jpeg"
    },
      {
        id:3,
        name:"Ahmed",
        text:"Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        img:"https://images.pexels.com/photos/5920775/pexels-photo-5920775.jpeg"
    },
      {
        id:4,
        name:"Osama",
        text:"Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        img:"https://images.pexels.com/photos/7752893/pexels-photo-7752893.jpeg"
    }

]
const Testimonoal = () => {
    // slider config
    const settings={
        dots:true,
        arrows:false,
        infinite:true,
        speed:500,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000,
        cssEase:"linear",
        pauseOnHover:true,
        pauseOnFocus:true,
        responsive:[
            {
                breakpoint:10000,
                settings:{
                    slidesToShow:3,
                    slidesToScroll:1,
                    infinite:true,
                },
            },
             {
                breakpoint:1024,
                settings:{
                    slidesToShow:2,
                    slidesToScroll:1,
                    infiniteSlide:2,
                },
            },
             {
                breakpoint:640,
                setting:{
                    slidesToShow:1,
                    slidesToScroll:1,
                    
                },
            },
        ]

    }
  return (
    
    <div style={bgStyle}>
    <div className='bg-white/80 dark:bg-gray-800/90
     py-14 dark:text-white'>
   <div className="container">
    {/* header section */}
    <div data-aos='fade-up' className='text-center mb-10 '>
        <h1 className='text-4xl text-bold text-yellow-400'>Testimonials</h1>
    </div>
    {/* testimonials card */}
    <div data-aos='zoom-in'>
     <Slider {...settings}>
        {
            TestimonoalData.map(({id,name,text,img})=>{
             return(
                <div key={id} className='my-6'>
                <div className='flex flex-col gap-6 shadow-lg px-6
                mx-4 py-8 rounded-3xl bg-white dark:bg-black relative'>
                 {/* content section */}
                 <div className='flex flex-col items-center gap-4'>
                    
                        <p className='text-xs'>{text}</p>
                    
                 </div>
                 {/* image section */}
                 <div className='flex items-center gap-4'>
                    <img 
                    src={img}
                    alt={name}
                    className='rounded-full w-16 h-16'
                    />
                    <div className='space-y-2'>
                        <h1 className='text-2xl font-bold
                         text-black/60 dark:text-yellow-300 font-cursive '>{name}</h1>
                        <p className='text-sm font-bold text-black/45
                        dark:text-white'>Developer</p>
                    </div>
                 </div>
                </div>
                </div>
             )
            })
        }
     </Slider>

    </div>
   </div>
    </div>
    </div>
  )
}

export default Testimonoal