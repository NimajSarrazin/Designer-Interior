import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import ClientOnly from './ClientOnly';

function HeroContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    if (titleRef.current && contentRef.current) {
      gsap.set([titleRef.current, contentRef.current], { opacity: 0, y: 50 });

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      }).to(
        contentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.5'
      );
    }
  }, []);

  return (
    <div ref={heroRef} className="relative min-h-screen h-screen flex items-center overflow-hidden w-full" style={{ zIndex: 1 }}>
      <div
        ref={backgroundRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000)',
          transform: 'scale(1.1)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* Decorative lines - hidden on mobile */}
      <div className="hidden md:block absolute top-1/4 right-8 lg:right-20 w-px h-24 lg:h-32 bg-gradient-to-b from-transparent via-amber-400 to-transparent" />
      <div className="hidden md:block absolute bottom-1/4 left-8 lg:left-20 w-24 lg:w-32 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

      <div className="relative w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
              <span className="text-amber-400 text-lg sm:text-xl md:text-2xl">★</span>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs tracking-widest text-amber-400">INTERIOR DESIGN AWARDS</p>
              <p className="text-xs sm:text-sm text-white/60">2026</p>
            </div>
          </motion.div>
{/* Title Section - Full Width Flex Column */}
<div ref={titleRef} className="relative w-full flex flex-col mb-4 font-bold sm:mb-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[100px] xl:text-[180px] leading-none tracking-tight">
            Your House is
          </h1>
          <h1 className="text-4xl font-bold  sm:text-5xl md:text-6xl lg:text-[100px] xl:text-[180px] leading-none tracking-tight text-right">
            the Place{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-400">of Mood</span>
          </h1>
        </div>

          {/* <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 mb-8 sm:mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-amber-400 text-black font-medium tracking-wider rounded-full hover:bg-amber-500 transition-all duration-300 flex items-center justify-center space-x-3 text-sm sm:text-base"
            >
              <span>DÉCOUVRIR</span>
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.div>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'white', color: 'black' }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 border-2 border-white/30 backdrop-blur-sm rounded-full hover:bg-white hover:text-black transition-all duration-300 font-medium tracking-wider text-sm sm:text-base"
            >
              NOS PROJETS
            </motion.button>
          </div> */}

          <div ref={contentRef} className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 md:space-x-8">
            <div className="h-px w-16 sm:w-32 bg-gradient-to-r from-amber-400 to-transparent" />
            <p className="text-base sm:text-lg md:text-xl text-white/80 font-light tracking-wide">We Craft Interiors Since 2018</p>
          </div>
        </div>
      </div>
      

      {/* Info cards - responsive positioning */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="hidden md:block absolute bottom-8 lg:bottom-12 right-4 lg:right-12 space-y-3 text-right max-w-[200px] lg:max-w-none"
      >
        <div className="backdrop-blur-md bg-white/5 px-4 lg:px-6 py-3 lg:py-4 rounded-lg border border-white/10">
          <p className="text-[10px] lg:text-xs tracking-widest text-amber-400 mb-1">LOCALISATION</p>
          <p className="text-xs lg:text-sm">France, Paris</p>
          <p className="text-[10px] lg:text-sm text-white/60">Str. Believein Yourself 29, App. 390</p>
        </div>
        <div className="backdrop-blur-md bg-white/5 px-4 lg:px-6 py-3 lg:py-4 rounded-lg border border-white/10">
          <p className="text-[10px] lg:text-xs tracking-widest text-amber-400 mb-1">CONTACT</p>
          <p className="text-xs lg:text-sm">hi@housemood.com</p>
          <p className="text-[10px] lg:text-sm text-white/60">(099) 791-00-75</p>
        </div>
      </motion.div>

      {/* Scroll indicator - responsive positioning */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="hidden sm:flex absolute bottom-6 sm:bottom-8 lg:bottom-12 left-4 sm:left-8 lg:left-12 items-center space-x-3 sm:space-x-4"
      >
        <motion.div
          animate={{ height: [64, 96, 64] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-16 sm:h-20 lg:h-24 bg-gradient-to-b from-amber-400 to-transparent"
        />
        <p className="text-[10px] sm:text-xs tracking-widest rotate-180 text-white/60" style={{ writingMode: 'vertical-rl' }}>
          SCROLL
        </p>
      </motion.div>
      
    </div>
  );
}

export default function Hero() {
  return (
    <ClientOnly>
      <HeroContent />
    </ClientOnly>
  );
}

