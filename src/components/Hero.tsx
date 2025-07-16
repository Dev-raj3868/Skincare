'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Search, ShoppingCart, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useEffect(() => {
    gsap.fromTo(
      '.girl-img',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.girl-img',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section
      className="relative overflow-hidden pb-32 w-full font-[Inter]"
      style={{ backgroundColor: '#EFF5E1' }}
    >
      <div className="hero-content relative z-10 w-full flex flex-col px-4 md:px-8 lg:px-16">
        {/* Navigation */}
        <nav className="flex justify-between items-center py-6 mb-8">
          <div
            className="text-2xl font-bold tracking-tight"
            style={{ color: '#2D3B36' }}
          >
            SKINCARE
          </div>
          <div className="hidden md:flex space-x-8">
            {['All Products', 'Serum', 'Sunscreen', 'Bundle'].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:opacity-80 transition-opacity text-sm font-medium"
                style={{ color: '#2D3B36' }}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Icon Section */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FEFFF4' }}
            >
              <Search className="w-5 h-5 text-[#2D3B36]" />
            </div>

            {/* Cart with text */}
            <div className="flex items-center space-x-2">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FEFFF4' }}
              >
                <ShoppingCart className="w-5 h-5 text-[#2D3B36]" />
              </div>
              <span className="text-sm font-medium text-[#2D3B36]">
                Cart (1)
              </span>
            </div>

            {/* Profile Icon */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FEFFF4' }}
            >
              <User className="w-5 h-5 text-[#2D3B36]" />
            </div>
          </div>
        </nav>

        {/* Hero Main Content */}
        <div className="relative flex-1 flex items-center justify-center">
          {/* Left Side - Text and Button */}
          <div className="absolute left-4 top-16 z-30 max-w-xs font-[Inter]">
            <p
              className="text-sm leading-relaxed"
              style={{ color: '#2D3B36' }}
            >
              Transform your skincare routine with premium products that restore,
              protect, and enhance your natural glow every day.
            </p>

            <Button
              size="lg"
              className="mt-20 px-8 py-4 text-sm font-medium rounded-full"
              style={{ backgroundColor: '#2D3B36', color: '#EFF5E1' }}
            >
              Shop Now
            </Button>
          </div>

          {/* Center Text */}
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2 text-center z-30 font-[Inter]">
            <h1
              className="text-5xl md:text-6xl font-bold leading-none tracking-tight"
              style={{ color: '#2D3B36' }}
            >
              GLOW
              <br />
              NATUR-
              <br />
              ALLY
            </h1>
          </div>

          {/* Right side - Product image */}
          <div className="absolute right-4 top-14 z-30">
            <div className="w-40 h-50 rounded-[2rem] overflow-hidden shadow-md">
              <img
                src="/lovable-uploads/370bc378-2800-4730-878a-6cf7b0d8b663.png"
                alt="PLUM skincare product"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Overlap Section: Large SKINCARE text with girl image on top */}
        <div className="relative mt-60 mb-0 flex justify-center items-center font-[Inter]">
          <h2
            className="absolute top-10 text-[23vw] font-bold leading-none tracking-tighter text-center"
            style={{ color: '#2D3B36' }}
          >
            SKINCARE
          </h2>

          <div className="girl-img relative z-10">
            <div className="w-[340px] h-[360px] rounded-[2rem] overflow-hidden shadow-lg">
              <img
                src="/girl-image.png"
                alt="Girl with skincare"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Paragraph with spacing and left-aligned text */}
        <div className="mt-16 w-full font-[Inter] px-4 md:px-8 lg:px-16">
          <p className="text-xl md:text-4xl leading-relaxed text-[#2D3B36] font-light text-left">
            Experience the ultimate in skincare with our expertly formulated products,
            crafted to nourish, protect, and rejuvenate your skin. Combining the finest
            natural ingredients with advanced science, our collection ensures every skin
            type can achieve a radiant, healthy glow. Embrace your beauty with confidence
            every day. Experience the ultimate in skincare with our expertly formulated
            products, crafted to nourish, protect, and rejuvenate your skin.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
