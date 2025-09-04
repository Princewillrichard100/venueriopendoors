"use client";
import { useEffect, useState, useRef } from "react";
import VenueriSection from "./VenueriOpenDoors/Section1";
import VenueriSecondSection from "./VenueriOpenDoors/Section2";
import MoreThanHallsSection from "./VenueriOpenDoors/Section3";
import EventServicesSection from "./VenueriOpenDoors/Section4";
import CelebrationSection from "./VenueriOpenDoors/Section5";
import PhoneMockupSection1 from "./VenueriOpenDoors/Section6";
import PhoneMockupSection2 from "./VenueriOpenDoors/Section7";

// Custom hook for intersection observer
const useIntersectionObserver = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const isIntersecting = entry.isIntersecting;
      setIsVisible(isIntersecting);
      
      if (isIntersecting && !hasBeenVisible) {
        setHasBeenVisible(true);
      }
    }, {
      threshold: 0.1,
      rootMargin: '50px',
      ...options
    });

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [hasBeenVisible, options]);

  return [elementRef, isVisible, hasBeenVisible];
};

// Enhanced Section Wrapper Component
const AnimatedSection = ({ 
  children, 
  animation = 'fadeUp', 
  delay = 0, 
  className = '',
  parallax = false 
}) => {
  const [ref, isVisible, hasBeenVisible] = useIntersectionObserver();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (!parallax) return;
    
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [parallax]);

  const getAnimationClasses = () => {
    const baseClasses = 'transition-all duration-1000 ease-out';
    
    switch (animation) {
      case 'fadeUp':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-12'
        }`;
      case 'fadeDown':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 -translate-y-12'
        }`;
      case 'fadeLeft':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 translate-x-12'
        }`;
      case 'fadeRight':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 -translate-x-12'
        }`;
      case 'zoomIn':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 scale-100' 
            : 'opacity-0 scale-95'
        }`;
      case 'zoomOut':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 scale-100' 
            : 'opacity-0 scale-105'
        }`;
      case 'rotateIn':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 rotate-0' 
            : 'opacity-0 rotate-12'
        }`;
      case 'slideUp':
        return `${baseClasses} ${
          hasBeenVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-24'
        }`;
      default:
        return baseClasses;
    }
  };

  const parallaxStyle = parallax ? {
    transform: `translateY(${scrollY * 0.1}px)`
  } : {};

  return (
    <div
      ref={ref}
      className={`${getAnimationClasses()} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        ...parallaxStyle
      }}
    >
      {children}
    </div>
  );
};

// Progress Bar Component
const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollHeight) * 100;
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-white z-50">
      <div 
        className="h-full bg-green-600 transition-all duration-300 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};

// Floating Elements Component
const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Very subtle floating shapes */}
      <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-gray-50 rounded-full animate-bounce opacity-5" 
           style={{ animationDelay: '0s', animationDuration: '4s' }} />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-gray-100 rounded-full animate-bounce opacity-8" 
           style={{ animationDelay: '1s', animationDuration: '5s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-green-600 rounded-full animate-bounce opacity-3" 
           style={{ animationDelay: '2s', animationDuration: '6s' }} />
      <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-gray-50 rounded-full animate-bounce opacity-6" 
           style={{ animationDelay: '0.5s', animationDuration: '4.5s' }} />
    </div>
  );
};

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    setLoaded(true);

    // Track current section for additional effects
    const sections = document.querySelectorAll('section[data-section]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionIndex = parseInt(entry.target.getAttribute('data-section'));
          setCurrentSection(sectionIndex);
        }
      });
    }, { threshold: 0.5 });

    sections.forEach((section) => observer.observe(section));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative bg-white min-h-screen">
      {/* Global CSS for custom animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px rgba(22, 163, 74, 0.05); }
          50% { box-shadow: 0 0 25px rgba(22, 163, 74, 0.1); }
        }
        
        @keyframes slide-in-right {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-slide-in-right { animation: slide-in-right 0.8s ease-out; }
      `}</style>

      {/* Scroll Progress Bar */}
      <ScrollProgress />
      
      {/* Floating Background Elements */}
      <FloatingElements />

      {/* Hero Section with special entrance */}
      <AnimatedSection 
        animation="zoomIn" 
        delay={0}
        className="relative"
      >
        <section data-section="0" className="relative z-10 bg-white">
          <VenueriSection />
        </section>
      </AnimatedSection>

      {/* Second Section with slide up */}
      <AnimatedSection 
        animation="slideUp" 
        delay={200}
        className="relative"
      >
        <section data-section="1" className="relative z-10 bg-white">
          <VenueriSecondSection />
        </section>
      </AnimatedSection>

      {/* More Than Halls with fade from right */}
      <AnimatedSection 
        animation="fadeLeft" 
        delay={300}
        className="relative"
      >
        <section data-section="2" className="relative z-10 bg-white">
          <MoreThanHallsSection />
        </section>
      </AnimatedSection>

      {/* Event Services with zoom in */}
      <AnimatedSection 
        animation="zoomIn" 
        delay={400}
        className="relative"
      >
        <section data-section="3" className="relative z-10 bg-white">
          <EventServicesSection />
        </section>
      </AnimatedSection>

      {/* Celebration with rotate in */}
      <AnimatedSection 
        animation="rotateIn" 
        delay={500}
        className="relative"
      >
        <section data-section="4" className="relative z-10 bg-white">
          <CelebrationSection />
        </section>
      </AnimatedSection>

      {/* Phone Mockup Sections with float animation and parallax */}
      <AnimatedSection 
        animation="fadeUp" 
        delay={600}
        className="animate-float relative"
        parallax={true}
      >
        <section data-section="5" className="relative z-10 bg-white">
          <div className="animate-pulse-glow">
            <PhoneMockupSection1 />
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection 
        animation="zoomOut" 
        delay={700}
        className="animate-float relative"
        parallax={true}
      >
        <section data-section="6" className="relative z-10 bg-white">
          <div className="animate-pulse-glow">
            <PhoneMockupSection2 />
          </div>
        </section>
      </AnimatedSection>

      {/* Section Navigation Dots */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-40">
        <div className="flex flex-col space-y-4">
          {[0, 1, 2, 3, 4, 5, 6].map((index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-500 hover:scale-110 ${
                currentSection === index 
                  ? 'bg-green-600 scale-125 shadow-lg shadow-green-600/20' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
              onClick={() => {
                const section = document.querySelector(`[data-section="${index}"]`);
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          ))}
        </div>
      </div>

      {/* Page Load Overlay */}
      <div className={`fixed inset-0 bg-white z-50 flex items-center justify-center transition-all duration-1200 ${
        loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-100 border-t-green-600 rounded-full animate-spin mb-6"></div>
          <p className="text-gray-600 font-medium text-lg">Loading Experience...</p>
        </div>
      </div>
    </div>
  );
}