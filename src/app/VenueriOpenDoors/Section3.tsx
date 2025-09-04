"use client";
import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Image, { StaticImageData } from "next/image";


import homeGatheringIcon from "../../../public/grid1.png";
import studioEquipmentIcon from "../../../public/grid2.png";
import beachUmbrellaIcon from "../../../public/grid26.png";
import classicalHallIcon from "../../../public/grid28.png";
import phoneMockup from "../../../public/grid3.png";

// Framer Motion Variants
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const phoneVariants: Variants = {
  hidden: { opacity: 0, x: 100, rotate: 5 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 1 },
  },
};

// Icon Card Component
interface IconCardProps {
  imageSrc: StaticImageData;
  title: string;
}

const IconCard = ({ imageSrc, title }: IconCardProps) => (
  <motion.div
    className="flex flex-col items-center text-center group cursor-pointer"
    variants={itemVariants}
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.3 }}
  >
    <div className="relative mb-4 w-20 h-20 sm:w-24 sm:h-24">
      <Image
        src={imageSrc}
        alt={title}
        fill
        className="object-contain select-none pointer-events-none"
        draggable={false}
      />
    </div>
    <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-1 leading-tight">
      {title}
    </h3>
  </motion.div>
);

export default function MoreThanHallsSection() {
  const iconData = [
    { imageSrc: homeGatheringIcon, title: "Homes for small gatherings" },
    {
      imageSrc: studioEquipmentIcon,
      title: "Studios for Music, Photoshoots, Podcasts, etc",
    },
    {
      imageSrc: beachUmbrellaIcon,
      title: "Rooftops, Beach, and Gardens for outdoor moments",
    },
    {
      imageSrc: classicalHallIcon,
      title: "Classical halls for bigger celebrations",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
              variants={itemVariants}
            >
              More Than Just Halls
            </motion.h2>
            <motion.p
              className="text-base sm:text-lg text-gray-600"
              variants={itemVariants}
            >
              Spaces for every kind of event.
            </motion.p>
          </div>

          {/* Content */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left Icons */}
            <motion.div
              className="w-full lg:w-1/2 order-2 lg:order-1"
              variants={itemVariants}
            >
              <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:gap-10 place-items-center">
                {/* Header aligned with icons */}
                <h3 className="col-span-2 text-center text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">
                  Now you can host in:
                </h3>

                {/* Icon Cards */}
                {iconData.map((item, index) => (
                  <IconCard key={index} {...item} />
                ))}
              </div>
            </motion.div>

            {/* Right Phone with gentle float */}
            <motion.div
              className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center lg:justify-end"
              variants={phoneVariants}
            >
              <motion.div
                className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg"
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Glow background */}
                <div className="absolute -inset-10 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full blur-3xl opacity-30"></div>

                <Image
                  src={phoneMockup}
                  alt="Hand holding phone"
                  className="relative z-10 w-full object-contain drop-shadow-2xl select-none pointer-events-none"
                  draggable={false}
                  priority
                />

                {/* Floating decorative circles */}
                <motion.div
                  className="absolute top-10 -left-4 w-3 h-3 bg-blue-400 rounded-full opacity-60"
                  animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute bottom-20 -right-6 w-2 h-2 bg-purple-400 rounded-full opacity-60"
                  animate={{ y: [0, 15, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.div
            className="text-center mt-16 sm:mt-20 lg:mt-24"
            variants={itemVariants}
          >
            <motion.button
              className="inline-flex items-center px-8 py-4 bg-gray-700 hover:bg-gray-900 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              Join the waitlist
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
