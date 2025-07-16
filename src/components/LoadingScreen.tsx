
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const LoadingScreen = () => {
  const loadingRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Elegant loading animation
    tl.from(logoRef.current, {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    })
    .to(logoRef.current, {
      scale: 1.1,
      duration: 0.5,
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1
    }, "+=0.5");
  }, []);

  return (
    <div
      ref={loadingRef}
      className="loading-screen fixed inset-0 bg-black flex items-center justify-center z-50"
    >
      <div ref={logoRef} className="text-white">
        <div className="w-16 h-16 border-2 border-white rounded-full animate-pulse">
          <div className="w-full h-full border-2 border-transparent border-t-white rounded-full animate-spin"></div>
        </div>
        <p className="text-sm font-light mt-4 tracking-wider">LUXURY</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
