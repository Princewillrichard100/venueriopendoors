"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";

import mock1 from "../../../public/phone1.jpg";
import mock2 from "../../../public/phone2.png";
import mock3 from "../../../public/phone3.png";

const PhoneMockupSection1 = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const phones: { id: number; img: StaticImageData; delay: number }[] = [
    { id: 1, img: mock1, delay: 0 },
    { id: 2, img: mock2, delay: 200 },
    { id: 3, img: mock3, delay: 400 },
  ];

  return (
    <div className="relative min-h-screen bg-white py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Your event planning,{" "}
            <span className="text-green-600">all in one place</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From search to booking and follow-up, everything happens in one
            clean, simple flow.
          </p>
        </div>

        {/* Phone Mockups */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {phones.map((phone) => (
            <div
              key={phone.id}
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              } animate-float`}
              style={{ animationDelay: `${phone.delay}ms` }}
            >
              <Image
                src={phone.img}
                alt={`App screen ${phone.id}`}
                className="w-64 h-auto md:w-72 object-contain drop-shadow-2xl"
                placeholder="blur"
                priority={phone.id === 1}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <button className="px-8 py-4 bg-green-600 text-white font-semibold rounded-full shadow-lg hover:bg-green-700 transition-all duration-300">
            Get Started
          </button>
        </div>
      </div>

      {/* Floating animation CSS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PhoneMockupSection1;
