"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";

// Import local images
import weddingImg from "../../../public/pic2.jpg";
import nightImg from "../../../public/pic4.jpg";
import birthdayImg from "../../../public/pic3.jpg";
import danceImg from "../../../public/pic1.jpg";

const CelebrationSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Content */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1 className="text-3xl md:text-5xl font-semibold text-gray-800 mb-4 leading-tight">
            Every celebration starts with the{" "}
            <span className="relative">
              right space
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-green-600 rounded-full transform scale-x-0 animate-[scaleX_1s_ease-out_1.5s_forwards] origin-left"></div>
            </span>
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Open Doors makes it easier to find that space, connect with the
            right people, and create moments you'll always remember.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left - Large Wedding */}
          <div
            className={`
              relative overflow-hidden rounded-2xl shadow-lg bg-white
              transform transition-all duration-700 ease-out
              hover:scale-[1.02] hover:shadow-2xl row-span-2
              ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }
            `}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <Image
              src={weddingImg}
              alt="Outdoor wedding ceremony with white chairs"
              className={`w-full h-full object-cover transition-all duration-500 ${
                hoveredCard === 0 ? "scale-110" : "scale-100"
              }`}
              placeholder="blur"
              priority
            />
          </div>

          {/* Right - Medium Night Celebration */}
          <div
            className={`
              relative overflow-hidden rounded-2xl shadow-lg bg-white
              transform transition-all duration-700 ease-out
              hover:scale-[1.02] hover:shadow-2xl
              ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }
            `}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <Image
              src={nightImg}
              alt="Group celebration at night"
              className={`w-full h-[250px] md:h-[300px] object-cover transition-all duration-500 ${
                hoveredCard === 1 ? "scale-110" : "scale-100"
              }`}
              placeholder="blur"
            />
          </div>

          {/* Right Bottom - Two Small Images */}
          <div className="grid grid-cols-2 gap-6">
            {[birthdayImg, danceImg].map((src: StaticImageData, i) => (
              <div
                key={i}
                className={`
                  relative overflow-hidden rounded-2xl shadow-lg bg-white
                  transform transition-all duration-700 ease-out
                  hover:scale-[1.02] hover:shadow-2xl
                  ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }
                `}
                onMouseEnter={() => setHoveredCard(i + 2)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <Image
                  src={src}
                  alt={i === 0 ? "Birthday celebration" : "Wedding dance"}
                  className={`w-full h-[200px] object-cover transition-all duration-500 ${
                    hoveredCard === i + 2 ? "scale-110" : "scale-100"
                  }`}
                  placeholder="blur"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div
          className={`
            text-center mt-16 transition-all duration-1000 delay-1000
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          <button
            className="
              group relative px-8 py-4 bg-gradient-to-r from-green-600 to-green-800 
              text-white font-semibold rounded-full shadow-lg
              transform transition-all duration-300 hover:scale-105 hover:shadow-xl
              overflow-hidden
            "
          >
            <span className="relative z-10">Explore Spaces</span>
            <div className="absolute inset-0 bg-gradient-to-r from-green-900 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes scaleX {
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};

export default CelebrationSection;
