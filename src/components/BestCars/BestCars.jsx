import React from 'react'
import Img1 from '../../assets/yellow-cab.png';
import Img2 from '../../assets/7-car.png';
import Img3 from '../../assets/3-car.png';
import Img4 from '../../assets/4-car.png';
import Img5 from '../../assets/5-car.png';
import Img6 from '../../assets/6-car.png';
import Image from 'next/image';
const ServicesData=[
    {
        id:1,
        img:Img1 ,
        name:"Toyota" ,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aliquam nam iusto velit, quaerat molestias.,",
        aosDelay: "100",
        price:10,
    },
    {
        id:2,
        img:Img2 ,
        name:"Kia" ,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aliquam nam iusto velit, quaerat molestias.,",
        aosDelay: "400",
         price:15,
    },
    {
        id:3,
        img:Img3 ,
        name:"Torris" ,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aliquam nam iusto velit, quaerat molestias.,",
        aosDelay: "700",
         price:25,
    },
    {
        id:4,
        img:Img4 ,
        name:"Volvo",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aliquam nam iusto velit, quaerat molestias.,",
        aosDelay: "1000",
         price:18,
    },
    {
        id:5,
        img:Img5 ,
        name:"Nissan" ,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aliquam nam iusto velit, quaerat molestias.,",
        aosDelay: "1200",
         price:30,
    },
    {
        id:6,
        img:Img6 ,
        name:"Bassat" ,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aliquam nam iusto velit, quaerat molestias.,",
        aosDelay: "1400",
         price:35,
    },
    
]
 const BestCars = () => {
  return (
    <div className='py-10 bg-black
     dark:bg-black dark:text-white text-white'>
        <div className="container">
            {/* header title section */}
          <div data-aos="fade-up" className='text-center mb-20'>
            <h1 className='text-4xl font-bold
             text-white'>Choose Best car</h1>
          </div>
          {/* best car card section */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
            gap-14 place-items-center mx-5">
              {
                ServicesData.map(({id,name,img,description,aosDelay,price})=>{
                return(
                    <div className=' p-5 group rounded 
                    dark hover:!bg-yellow shadow-4xl
                     duration-200 max-w-[300px] relative'
                     key={id}
                      data-aos="fade-up"
                      data-aos-delay={aosDelay}>
                        {/* image section */}
                        <div className='h-[110px]'>
                            <Image src={img} 
                            alt=''
                            className='max-w-[200px] block mx-auto
                            transform -translate-y-8 
                            group-hover:scale-110 line-clamp-2
                             group-hover:translate-x-4 duration-300'
                            ></Image>
                        </div>
                        {/* text content section */}
                        <div className='p-4 text-center space-y-4'>
                            <h1 className='text-2xl font-bold'>{name}</h1>
                            <p className='text-gray-400 dark text-sm:line-clamp-2
                             group-hover:text-black'>{description}</p>
                            <p className='text-black text-2xl 
                            font-bold
                             group-hover:text-black bg-amber-400'>$ {price}/km</p>
                             <button className='bg-black text-white 
                             py-2 px-4 rounded-lg '>Read More</button>
                        </div>
                    </div>

                )
                })
              }
            </div>
          </div>
        </div>
    </div>
  )
}
export default BestCars;
