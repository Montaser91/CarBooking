// "use client"
// import React,{useState,useEffect} from 'react'
// import {BiSolidSun,BiSolidMoon} from 'react-icons/bi'
 
// const DarkMode = () => {
//   const [theme,setTheme]=useState(
//    typeof window !== "undefined"
//     && localStorage.getItem("theme") 
//     ? localStorage.getItem('theme'):"light"
//   );
//   const element= typeof document !== "undefined"
//   ? document.documentElement :null;
//   useEffect(()=>{
//     localStorage.getItem("theme",theme);
//     if(theme === "dark"){
//       element.classList.add("dark");
//     }else{
//       element.classList.remove("light");
//       element.classList.remove("dark");
//     }
//   });
//   return (
//     <>
//     {theme==("dark")?(
//       <BiSolidSun onClick={()=>setTheme("light")}
//        className='text-2xl text-yellow-300'/>
//     ):(
//       <BiSolidMoon onClick={()=>(
//      setTheme("dark")
//       )} className='text-2xl text-orange-400'/>
//     )

//     }
//     </>
//   )
// }
// export default DarkMode;
"use client";
import React, { useState, useEffect } from 'react';
import { BiSolidSun, BiSolidMoon } from 'react-icons/bi';

const DarkMode = () => {
  const [theme, setTheme] = useState(
    typeof window !== "undefined" && localStorage.getItem("theme")
      ? localStorage.getItem('theme')
      : "light"
  );

  // Fixed typo: "undefind" -> "undefined"
  const element = typeof document !== "undefined"
    ? document.documentElement
    : null;

  useEffect(() => {
    // Fixed: Use setItem to save theme, not getItem
    localStorage.setItem("theme", theme);
    
    if (element) {  // Added safety check
      if (theme === "dark") {
        element.classList.add("dark");
      } else {
        element.classList.remove("dark");
        // Removed redundant "light" removal
      }
    }
  }, [theme, element]); // Added dependency array

  return (
    <>
      {theme === "dark" ? (
        <BiSolidSun 
          onClick={() => setTheme("light")}
          className='text-2xl text-yellow-300 cursor-pointer'
        />
      ) : (
        <BiSolidMoon 
          onClick={() => setTheme("dark")}
          className='text-2xl text-orange-400 cursor-pointer'
        />
      )}
    </>
  );
};

export default DarkMode;