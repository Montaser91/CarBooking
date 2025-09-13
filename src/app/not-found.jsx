import Image from "next/image";
import NotFoundImage from '../assets/notfound.svg'

export default function NotFound(){
return(
    <div className="bg-white dark:bg-black
     h-screen flex flex-col gap-12 justify-center 
     items-center duration-300">
   <Image src={NotFoundImage} alt="not-found" 
   className="max-w-[400px]"/>
   <h1 className="text-3xl text-center
    font-bold capitalize  dark:text-white">page not found</h1>
    </div>
)
}