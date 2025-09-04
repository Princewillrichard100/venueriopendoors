"use client";
import React from "react";
import Image, { StaticImageData } from "next/image";

// image imports
import chairsImg from "../../../public/card3.jpg";
import decorImg from "../../../public/card1.jpg";
import photographyImg from "../../../public/card2.jpg";

const EventServicesSection = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            More than space, now a full experience
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            From catering to décor and photography, you can now give guests
            everything they need for a complete, unforgettable event setup, all
            booked in one seamless experience.
          </p>
        </div>

        {/* Cards */}
        <div className="relative flex flex-col md:flex-row md:items-start md:justify-center gap-10 md:gap-0 min-h-[580px]">
          {/* Chairs & Tables */}
          <div className="group md:absolute md:left-8 md:top-20 transform md:rotate-[-8deg] hover:md:rotate-[-4deg] transition-transform duration-500">
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden w-full max-w-sm h-[480px] flex flex-col">
              <div className="relative w-full h-60">
                <Image
                  src={chairsImg}
                  alt="Elegant dining setup with chairs and tables"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable={false}
                />
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                    Chairs & Tables
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Whether it's a banquet, a conference or an intimate
                    gathering, ensure every guest sits comfortably at the table.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Event Décor */}
          <div className="group md:absolute md:top-0 md:left-1/2 md:-translate-x-1/2 transform md:rotate-[2deg] hover:md:rotate-0 transition-transform duration-500 z-20">
            <div className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden w-full max-w-sm h-[480px] flex flex-col relative">
              {/* Floating decoration */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="flower-spin absolute top-4 right-4">✿</div>
                <div
                  className="flower-spin-reverse absolute bottom-6 left-4"
                  style={{ animationDelay: "1s" }}
                >
                  ❀
                </div>
                <div
                  className="flower-spin absolute top-1/2 left-1/2"
                  style={{ animationDelay: "2s" }}
                >
                  ✿
                </div>
              </div>
              <div className="relative w-full h-60">
                <Image
                  src={decorImg}
                  alt="Luxury event décor"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable={false}
                />
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between relative z-10">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                    Event Décor
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Transform your venue into the story they want to tell. With
                    décor add-ons, every detail becomes part of the memory.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Photography */}
          <div className="group md:absolute md:right-8 md:top-24 transform md:rotate-[6deg] hover:md:rotate-[3deg] transition-transform duration-500">
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden w-full max-w-sm h-[480px] flex flex-col">
              <div className="relative w-full h-60">
                <Image
                  src={photographyImg}
                  alt="Professional photographer capturing moments"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable={false}
                />
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                    Photography & Videography
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Capture the magic. Our guests expect a professional lens on
                    their lives—go one step further after the lights go out.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes flower-spin {
          0% { transform: rotate(0deg) scale(1); opacity: 0.3; }
          50% { transform: rotate(180deg) scale(1.2); opacity: 0.6; }
          100% { transform: rotate(360deg) scale(1); opacity: 0.3; }
        }
        @keyframes flower-spin-reverse {
          0% { transform: rotate(360deg) scale(1); opacity: 0.4; }
          50% { transform: rotate(180deg) scale(0.8); opacity: 0.7; }
          100% { transform: rotate(0deg) scale(1); opacity: 0.4; }
        }
        .flower-spin {
          animation: flower-spin 4s ease-in-out infinite;
        }
        .flower-spin-reverse {
          animation: flower-spin-reverse 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default EventServicesSection;
