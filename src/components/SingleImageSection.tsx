
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';

const SingleImageSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(sectionRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%"
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="relative w-full h-[600px] md:h-[700px] rounded-3xl overflow-hidden">
          {/* Background Image */}
          <img
            src="/lovable-uploads/4e4e47b7-0af1-4080-a8c2-8fd7346eb697.png"
            alt="Natural skincare with botanical elements"
            className="w-full h-full object-cover"
          />
          
          {/* Overlay Content - Shifted downward */}
          <div className="absolute inset-0 bg-black bg-opacity-20 flex items-end justify-center pb-20">
            <div className="text-center text-white px-6">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Feel Beautiful Inside and Out<br />
                with Every Product.
              </h2>
              <Button 
                className="px-8 py-3 rounded-full font-medium text-lg"
                style={{ backgroundColor: 'white', color: '#2D3B36' }}
              >
                Shop Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SingleImageSection;
