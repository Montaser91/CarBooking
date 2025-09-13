 "use client" 

import Link from 'next/link';
import React from 'react';
import DarkMode from './DarkMode';
import ResponsiveMenu from './ResponsiveMenu';
import { HiMenuAlt1 ,HiMenuAlt3} from "react-icons/hi";
import {usePathname} from 'next/navigation';



export const Navlinks = [
  { id: 1, name: 'Home', link: '/' },
  { id: 2, name: 'About', link: '/about' },
  { id: 3, name: 'Feature', link: '/feature' },
  { id: 4, name: 'Blogs', link: '/blogs' },
  { id: 5, name: 'Contact', link: '/contact' }
];
const Navbar = () => {
  const pathname = usePathname();
  const [showMenu,setShowMenu] = React.useState(false);
  const toggleMenu = () =>{setShowMenu(!showMenu);};
  return <nav className='relative z-10 shadow-md
   w-full dark:bg-black dark:text-white duration-300'>
     <div className="container py-2 md:py-0">
        <div className="flex items-center 
        justify-between">
            <Link href="/" className='text-3xl font-bold'>
            <span className='secondary'>Swift</span>
            <span className='primary'>Ride</span>
            </Link>
            {/* desktop menu section */}
            <div className="hidden md:block">
                <ul className='flex items-center gap-6'>
            {
                Navlinks.map(({id, name,link})=>{
                  const isActive = pathname == link;
                    return(
                        <li key={id} className='py-4'>
                       <Link href={link}
                      className={`${ isActive ? "bg-yellow-500 dark:text-black" :""} text-lg font-medium
                       dark
                      py-2 px-4 hover:bg-amber-300
                      duration-300 rounded-full`} >{name}</Link>
                        </li>
                    )
                })
            }
           
                </ul>
                <div>
                  
                </div>
                
            </div>
            {/* mobile menu section */}
         
            <div className='md:hidden flex items-center
            gap-4'>
            <DarkMode />
         

            </div>
              
            {showMenu ? (<HiMenuAlt1 
            onClick={toggleMenu}
              className='cursor-pointer transition-all primary '
               size={30}/>) : (
                <HiMenuAlt3 
                onClick={toggleMenu}
              className='cursor-pointer transition-all secondary'
               size={30}/>
              )
            }
        </div>
     </div>
     
     <ResponsiveMenu showMenu={showMenu}/>
  </nav>
    
  
}

export default Navbar