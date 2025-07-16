'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeelBeautifulSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
        },
      }
    );
  }, []);

  const products = [
    {
      id: 1,
      name: 'ALYA SKIN CLEANSER.',
      price: '$29.99',
      image: '/lovable-uploads/54d3a67a-0beb-4959-a17f-1edda62a59b8.png',
    },
    {
      id: 2,
      name: 'RITUAL OF SAKURA.',
      price: '$27.99',
      image: '/lovable-uploads/22af881d-3b77-43d2-b86e-c4022ee2055b.png',
    },
    {
      id: 3,
      name: 'THE BODY LOTION.',
      price: '$19.99',
      image: '/lovable-uploads/e6dd1bdd-0350-40f1-ae96-a22f8031b860.png',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 md:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Left Badge */}
            <div className="flex items-center px-4 py-1 border border-[#2D3B36] rounded-full">
              <span className="w-3 h-3 rounded-full bg-[#2D3B36] mr-2"></span>
              <span className="text-[#2D3B36] text-sm font-medium">
                Best Selling Products
              </span>
            </div>

            {/* Center Title */}
            <h2
              className="text-center text-2xl md:text-4xl lg:text-5xl font-semibold flex-1"
              style={{ color: '#2D3B36' }}
            >
              Skincare That Brings Out
              <br />
              Your Natural Radiance
            </h2>

            {/* Right Arrows */}
            <div className="flex items-center space-x-2">
              <button className="w-10 h-10 rounded-full border border-[#2D3B36] flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-[#2D3B36]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-full bg-[#2D3B36] flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="w-full max-w-xs mx-auto">
              <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm relative">
                <CardContent className="p-0">
                  {/* Image with more height */}
                  <div className="relative overflow-hidden rounded-lg bg-gray-50 h-[450px]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Overlapping product details - more upward */}
                  <div className="-mt-28 mx-4 p-4 bg-white rounded-xl shadow-md relative z-10">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3
                          className="font-semibold text-base mb-1"
                          style={{ color: '#2D3B36' }}
                        >
                          {product.name}
                        </h3>
                        <p className="text-gray-600 text-xs">
                          FROM {product.price}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        className="rounded-lg p-2 hover:scale-105 transition-transform"
                        style={{
                          backgroundColor: 'white',
                          border: '1px solid white',
                        }}
                      >
                        <ShoppingCart className="w-4 h-4 text-[#2D3B36]" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeelBeautifulSection;
