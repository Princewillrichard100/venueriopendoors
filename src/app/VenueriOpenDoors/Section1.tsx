'use client';
import React, { useState, useEffect } from 'react';

const VenueriSection1 = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background decorative elements - responsive */}
      <div className="absolute inset-0">
        <div className="absolute top-16 sm:top-20 left-6 sm:left-10 w-20 sm:w-32 h-20 sm:h-32 bg-blue-100 rounded-full blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-32 sm:bottom-40 right-12 sm:right-20 w-32 sm:w-48 h-32 sm:h-48 bg-green-100 rounded-full blur-2xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 sm:w-24 h-16 sm:h-24 bg-purple-100 rounded-full blur-lg opacity-25 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header Section */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Logo - responsive */}
          <div className="flex items-center justify-center mb-6 sm:mb-8 group">
            <div className="w-5 sm:w-6 h-5 sm:h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-white"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 10 9 10s9-4.45 9-10V7l-10-5z" />
                <path d="M12 22s8-4 8-10V7l-8-5-8 5v5c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="ml-2 sm:ml-3 text-lg sm:text-xl font-bold text-gray-800 tracking-tight transition-all duration-300 group-hover:text-emerald-600">
              Venueri
            </span>
          </div>

          {/* Year + Heading - responsive layout */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 lg:space-x-6 mb-6 sm:mb-8 transition-all duration-1200 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            {/* 2025 - responsive */}
            <div className="flex space-x-1.5 sm:space-x-2 text-sm font-medium text-gray-500 order-2 sm:order-1">
              {['2', '0', '2', '5'].map((digit, index) => (
                <span
                  key={index}
                  className="px-2 sm:px-3 py-1.5 sm:py-2 bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-100 transition-all duration-500 hover:shadow-md hover:scale-105 hover:border-emerald-200 text-xs sm:text-sm"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {digit}
                </span>
              ))}
            </div>

            {/* Open Doors - responsive typography */}
            <h1
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-tight transition-all duration-1000 delay-500 order-1 sm:order-2 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              Open Doors
            </h1>
          </div>

          {/* Subheading - responsive */}
          <p
            className={`text-sm sm:text-base md:text-lg text-gray-600 max-w-xs sm:max-w-lg mx-auto leading-relaxed px-2 sm:px-0 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Halls were just the start. Now, discover studios, rooftops, private
            dinners, and creative spaces, all in the new Venueri experience.
          </p>
        </div>

        {/* Phone Mockup Frame - responsive */}
        <div
          className={`flex justify-center mb-16 sm:mb-20 relative overflow-hidden h-[200px] sm:h-[250px] md:h-[300px] transition-all duration-1200 delay-900 ${
            isVisible
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-20 scale-95'
          }`}
        >
          <div className="relative group">
            <div className="relative bg-black rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] p-1.5 sm:p-2 shadow-xl sm:shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl">
              {/* Screen container - responsive */}
              <div className="bg-white rounded-[1.8rem] sm:rounded-[2.2rem] md:rounded-[2.5rem] overflow-hidden relative h-[400px] sm:h-[500px] md:h-[600px] w-[200px] sm:w-[250px] md:w-[300px]">
                {/* App Screenshot */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(/firstsection.png)` }}
                ></div>

                {/* Status bar - responsive */}
                <div className="absolute top-0 left-0 right-0 z-10">
                  <div className="flex justify-between items-center px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-white bg-opacity-90 backdrop-blur-sm">
                    <span className="text-xs sm:text-sm font-semibold">9:41</span>
                    <div className="flex items-center space-x-1">
                      <div className="flex space-x-0.5 sm:space-x-1">
                        <div className="w-0.5 sm:w-1 h-0.5 sm:h-1 bg-black rounded-full"></div>
                        <div className="w-0.5 sm:w-1 h-0.5 sm:h-1 bg-black rounded-full"></div>
                        <div className="w-0.5 sm:w-1 h-0.5 sm:h-1 bg-black rounded-full"></div>
                        <div className="w-0.5 sm:w-1 h-0.5 sm:h-1 bg-gray-300 rounded-full"></div>
                      </div>
                      <div className="w-4 sm:w-5 md:w-6 h-2 sm:h-2.5 md:h-3 bg-black rounded-sm relative ml-1 sm:ml-2">
                        <div className="w-0.5 sm:w-1 h-0.5 sm:h-1 bg-black rounded-full absolute -right-0.5 sm:-right-1 top-0.5 sm:top-1"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dynamic island - responsive */}
                <div className="absolute top-1 sm:top-1.5 md:top-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 md:w-24 h-4 sm:h-5 md:h-6 bg-black rounded-full z-20"></div>
              </div>

              {/* Glowing effect */}
              <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-lg"></div>
            </div>
          </div>
        </div>

      </div>
    </div>
    
  );
};

export default VenueriSection1;