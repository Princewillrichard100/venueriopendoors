import React from "react";
import Image from "next/image";
import mockImage from "../../../public/secondsection.png"; // this is StaticImageData

const VenueriSecondSection = () => {
  return (
    <section className="relative bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 flex flex-col items-center text-center">
        {/* Text Section */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Finding the right space for your <br />
            event shouldn’t be stressful.
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            With Open Doors, we’ve made it easier to search, faster to talk to hosts,
            and possible to book all kinds of spaces, from big halls to homes and creative studios.
          </p>
        </div>

        {/* Single Image */}
        <div className="w-full max-w-3xl relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <Image
            src={mockImage}
            alt="Mockup"
            className="w-full h-auto object-contain select-none pointer-events-none"
            draggable={false}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default VenueriSecondSection;
