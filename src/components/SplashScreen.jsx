'use client';

import { useEffect, useState } from 'react';
import LogoLoading from '../assets/logoLoading.png'
import Image from 'next/image';  // ← Import Image
export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Simulate loading progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          // Hide splash after full progress
          setTimeout(() => setIsVisible(false), 300); // Fade out
          return 100;
        }
        const increase = Math.random() * 10;
        return Math.min(oldProgress + increase, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center transition-opacity duration-300">
      {/* Logo */}
      <div className="mb-6">
        <Image src={LogoLoading} alt="Logo" className="h-20 w-auto rounded-full" />
      </div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Optional: Progress Percentage */}
      <p className="mt-2 text-sm text-gray-500">{Math.round(progress)}%</p>
    </div>
  );
}