import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const centerPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const loadingBarRef = useRef<HTMLDivElement>(null);
  const loadingBarInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Safety check - ensure all refs are available
    if (
      !leftPanelRef.current ||
      !centerPanelRef.current ||
      !rightPanelRef.current ||
      !logoRef.current ||
      !loadingBarRef.current ||
      !loadingBarInnerRef.current
    ) {
      // Fallback: complete after 3.5 seconds if refs aren't ready
      const fallbackTimer = setTimeout(() => {
        onComplete();
      }, 3500);
      return () => clearTimeout(fallbackTimer);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500);
      },
    });

    // Initial setup - elements start hidden
    gsap.set([leftPanelRef.current, centerPanelRef.current, rightPanelRef.current], {
      opacity: 1,
    });

    gsap.set([logoRef.current, loadingBarRef.current], {
      opacity: 0,
      y: 30,
    });

    gsap.set(loadingBarInnerRef.current, {
      width: '0%',
    });

    // Animate logo and text
    tl.to(logoRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.3,
    })
      .to(
        loadingBarRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.5'
      )
      .to(
        loadingBarInnerRef.current,
        {
          width: '100%',
          duration: 2,
          ease: 'power1.inOut',
        },
        '-=0.3'
      )
      // Exit animations
      .to(
        leftPanelRef.current,
        {
          y: '-100%',
          duration: 1,
          ease: 'power2.inOut',
        },
        '+=0.5'
      )
      .to(
        centerPanelRef.current,
        {
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
        },
        '-=0.7'
      )
      .to(
        rightPanelRef.current,
        {
          y: '100%',
          duration: 1,
          ease: 'power2.inOut',
        },
        '-=1'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col sm:flex-row">
      {/* Left Panel - Slides Up */}
      <div ref={leftPanelRef} className="w-full sm:w-1/3 h-1/3 sm:h-full bg-neutral-100 relative">
        <div className="absolute inset-y-0 right-0 w-px bg-neutral-300 hidden sm:block" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-neutral-300 sm:hidden" />
      </div>

      {/* Center Panel - Stays and Fades */}
      <div ref={centerPanelRef} className="w-full sm:w-1/3 h-1/3 sm:h-full bg-neutral-100 relative flex flex-col items-center justify-center">
        <div className="absolute inset-y-0 right-0 w-px bg-neutral-300 hidden sm:block" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-neutral-300 sm:hidden" />

            {/* Logo and Text */}
            <div ref={logoRef} className="text-center space-y-4 sm:space-y-6 px-4 sm:px-6 md:px-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight">HOUSEMOOD</h1>

              <div className="flex items-center justify-center space-x-2 sm:space-x-4 flex-wrap gap-2">
                <span className="text-xs sm:text-sm text-black font-light">We Craft Interiors</span>
                <span className="text-amber-500 text-base sm:text-xl">✦</span>
                <span className="text-xs sm:text-sm text-black font-light">Since 2014</span>
              </div>

              {/* Loading bar */}
              <div ref={loadingBarRef} className="w-32 sm:w-40 md:w-48 h-0.5 bg-neutral-300 mx-auto overflow-hidden">
                <div ref={loadingBarInnerRef} className="h-full bg-amber-500 w-0" />
              </div>
            </div>
      </div>

      {/* Right Panel - Slides Down */}
      <div ref={rightPanelRef} className="w-full sm:w-1/3 h-1/3 sm:h-full bg-neutral-100 relative">
      </div>
    </div>
  );
}

