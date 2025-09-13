'use client';

import { useState, useEffect } from 'react';

export default function ScrollToTopButton() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG circle radius
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-5 w-14 h-14 flex
       items-center justify-center bg-white shadow-lg 
       rounded-full border-3 border-gray-200 hover:scale-105
        transition-transform z-40 focus:outline-none hover:shadow-xl active:scale-95"
      aria-label="Scroll to top"
    >
      <svg
        className="absolute inset-0 transform -rotate-90"
        height="60"
        width="60"
      >
        {/* Background circle */}
        <circle
          cx="30"
          cy="30"
          r={radius}
          stroke="lightgray"
          strokeWidth="4"
          fill="transparent"
        />
        {/* Progress circle */}
        <circle
          cx="30"
          cy="30"
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (scrollProgress / 100) * circumference}
          className="transition-all duration-100 ease-linear"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" /> {/* blue-500 */}
            <stop offset="100%" stopColor="#8B5CF6" /> {/* purple-500 */}
          </linearGradient>
        </defs>
      </svg>

      {/* Up Arrow Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-700 z-10"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>
    </button>
  );
}