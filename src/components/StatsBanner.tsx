import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import ClientOnly from './ClientOnly';

function StatsBannerContent() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Effect de montée au scroll avec GSAP
    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;
      
      // Calculer la position de la section par rapport au viewport
      const heroHeight = windowHeight;
      const sectionStart = heroHeight;
      const scrollProgress = Math.max(0, Math.min(1, (scrollY - sectionStart + windowHeight) / windowHeight));
      
      // Animation de montée - la section monte au scroll
      gsap.to(section, {
        y: -scrollProgress * 200,
        ease: 'power1.out',
        duration: 0.1,
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    // Stats animation
    const stats = statsRef.current?.querySelectorAll('.stat-item');
    if (stats) {
      gsap.from(stats, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.6,
      });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const stats = [
    {
      number: '2014',
      label: 'Year of establishment',
      description: 'More than 10 years in the field',
      images: ['profile1', 'profile2', 'profile3'],
      imageType: 'circle' as const,
    },
    {
      number: '304',
      label: 'Projects are launched',
      description: 'A lot of projects are done',
      images: ['project1', 'project2', 'project3'],
      imageType: 'rectangle' as const,
    },
    {
      number: '189',
      label: 'Clients are satisfied',
      description: 'These people love us',
      images: ['client1', 'client2', 'client3'],
      imageType: 'circle' as const,
    },
    {
      number: '12',
      label: 'Projects in work',
      description: 'What we do right now',
      images: ['work1', 'work2', 'work3'],
      imageType: 'rectangle' as const,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-neutral-100 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{ 
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="flex gap-4 justify-center max-w-[1200px] mx-auto">
        {/* Year Badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          <span className="text-sm sm:text-base text-neutral-600 font-light tracking-wider">2025</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-3xl  font-semibold leading-tight text-black mb-6 sm:mb-8 max-w-4xl"
        >
          Whether it's your home, office, or a commercial project, we are always dedicated to bringing your vision to
          life. <br />
          Our numbers speak better than words:
        </motion.h2>

        
      </div>
      {/* Stats Grid */}
      <div
          ref={statsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16 mb-16 sm:mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-item relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              {/* Timeline line */}
              {index < stats.length - 1 && (
                <div className="hidden lg:block absolute top-0 left-full w-full h-px bg-neutral-300">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-neutral-300 rounded-full" />
                </div>
              )}

              {/* Stat Number */}
              <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-black mb-4">
                {stat.number}
              </div>

              {/* Stat Label */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-black mb-2">{stat.label}</h3>

              {/* Stat Description */}
              <p className="text-sm sm:text-base text-neutral-600 font-light mb-6">{stat.description}</p>

              {/* Image Cluster */}
              <div
                className={`flex -space-x-2 sm:-space-x-3 ${
                  stat.imageType === 'circle' ? 'justify-start' : 'justify-start flex-col sm:flex-row'
                }`}
              >
                {stat.images.map((img, imgIndex) => (
                  <div
                    key={imgIndex}
                    className={`bg-neutral-300 border-2 border-white ${
                      stat.imageType === 'circle'
                        ? 'w-10 h-10 sm:w-12 sm:h-12 rounded-full'
                        : 'w-16 h-12 sm:w-20 sm:h-16 rounded-md'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <p className="text-lg sm:text-xl md:text-2xl font-light text-black">Want your own Design?</p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 sm:w-14 sm:h-14 bg-amber-400 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors shadow-lg"
          >
            <ArrowRight className="text-black w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg text-neutral-600 font-light">Slots are available.</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
        </motion.div>
    </section>
  );
}

export default function StatsBanner() {
  return (
    <ClientOnly>
      <StatsBannerContent />
    </ClientOnly>
  );
}

