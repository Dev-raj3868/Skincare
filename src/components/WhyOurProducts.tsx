import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WhyOurProducts = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (sectionRef.current && imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.1, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
          },
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 md:px-8 lg:px-16 bg-white font-inter text-[#2D3B36]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Section Badge */}
            <div className="mb-8">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium border border-[#2D3B36] bg-transparent">
                Why Our Products
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl leading-tight">
              YOUR SKIN DESERVES
              <br />
              THE BEST CARE.
            </h2>

            <p className="text-base leading-relaxed max-w-md">
              Discover a curated collection of skincare products designed to rejuvenate,
              protect, and pamper your skin. Explore our range crafted with love backed
              by science, and inspired by nature.
            </p>

      {/* Features List */}
<div className="space-y-8 mt-12">
  <div className="space-y-6">
    <div className="flex items-start space-x-6">
      <span className="text-5xl font-semibold">01</span>
      <div>
        <h3 className="text-5xl font-semibold mb-2">Bio Ingredients</h3>
        <p className="text-sm leading-relaxed">
          Get naturally beautiful and transform with our top bio ingredients
          creams for healthy, radiant skin.
        </p>
      </div>
    </div>

    <div className="flex items-start space-x-6">
      <span className="text-5xl font-semibold">02</span>
      <div>
        <h3 className="text-5xl mb-2 font-semibold">Everything Natural</h3>
        <p className="text-sm leading-relaxed">
          Pure ingredients for pure skin. The perfect solution for your skin care
          needs.
        </p>
      </div>
    </div>

    <div className="flex items-start space-x-6">
      <span className="text-5xl font-semibold">03</span>
      <div>
        <h3 className="text-5xl mb-2 font-semibold">All Handmade</h3>
        <p className="text-sm leading-relaxed">
          Made with love and care. Just for you. Give your skin the tender loving
          care it deserves.
        </p>
      </div>
    </div>
  </div>
</div>
</div>
          {/* Right Image */}
          <div className="relative">
            <div ref={imageRef} className="relative rounded-3xl overflow-hidden">
              <img
                src="/lovable-uploads/cca7b27d-5304-477c-ac90-7d33582d50ed.png"
                alt="Woman with skincare treatment"
                className="w-full h-[600px] object-cover"
              />

              {/* Award Badge */}
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#2D3B36]">
                    <span className="text-white text-xs font-bold">★</span>
                  </div>
                  <div>
                    <div className="text-xs font-medium">Best Skin Care Product</div>
                    <div className="text-xs">Award Winning</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Info */}
            <div className="flex justify-between items-center mt-6">
              <span className="text-sm font-medium">SINCE 2001</span>
              <a
                href="#"
                className="text-sm font-medium hover:opacity-80 transition-opacity"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyOurProducts;
