"use client";
import React, { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { Twitter, Instagram, Facebook } from "lucide-react";

// Import local images
import mock1 from "../../../public/mock1.png";
import mock2 from "../../../public/mock2.png";
import mock3 from "../../../public/mock3.png";

const PhoneMockupSection7= () => {
  const [isVisible, setIsVisible] = useState(false);
  const [waitlistCount, setWaitlistCount] = useState(1567);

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
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 tracking-tight">
            Venueri&apos;s Open Doors Release
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Most like never before
          </p>
        </div>

        {/* Phone Mockups */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-16">
          {phones.map((phone, index) => (
            <div
              key={phone.id}
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              } animate-float ${index === 1 ? "md:-mb-8" : ""}`}
              style={{ animationDelay: `${phone.delay}ms` }}
            >
              <div className="relative">
                <Image
                  src={phone.img}
                  alt={`App screen ${phone.id}`}
                  className="w-60 sm:w-64 md:w-72 lg:w-80 h-auto object-contain drop-shadow-2xl rounded-[2.5rem] bg-black p-1"
                  placeholder="blur"
                  priority={phone.id === 1}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Social Icons */}
        <div
          className={`flex justify-center gap-6 mb-8 transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter"
            className="text-gray-400 hover:text-black transition-colors"
          >
            <Twitter className="w-6 h-6" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="text-gray-400 hover:text-black transition-colors"
          >
            <Facebook className="w-6 h-6" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-gray-400 hover:text-black transition-colors"
          >
            <Instagram className="w-6 h-6" />
          </a>
        </div>

        {/* CTA */}
        <div
          className={`text-center mb-8 transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <button className="px-8 py-3 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-all duration-300 mb-4">
            Join the waitlist
          </button>
          <p className="text-sm text-gray-500">
            Join {waitlistCount.toLocaleString()}+ others
          </p>
        </div>

        {/* Footer */}
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-sm text-gray-400">
            © 2025 Venueri
          </p>
        </div>
      </div>

      {/* Floating animation CSS */}
      <style jsx>{`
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

export default PhoneMockupSection7;