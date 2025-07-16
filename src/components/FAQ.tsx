import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "Are your products safe for sensitive skin?",
    answer: "Absolutely! All our products are cruelty-free, and we never test on animals. Check individual product labels for specifics."
  },
  {
    question: "Are your products cruelty-free?",
    answer: "Yes, all our products are dermatologically tested and formulated with gentle, hypoallergenic ingredients suitable for sensitive skin."
  },
  {
    question: "What's your return policy?",
    answer: "We offer a 30-day money-back guarantee. If you're not satisfied with your purchase, you can return it within 30 days for a full refund."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide! International shipping typically takes 7-14 business days depending on your location."
  },
  {
    question: "How do I choose the right product?",
    answer: "Our skincare specialists can help you choose the perfect products for your skin type. Contact us for personalized recommendations."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Second item open by default
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Image */}
          <div className="relative">
            <div className="w-full aspect-square rounded-3xl border-4 border-gray-200 overflow-hidden bg-gray-100 flex items-center justify-center">
              <img 
                src="/lovable-uploads/229cc0df-425d-43c5-90a3-26c0845a5214.png"
                alt="Skincare product"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right side - FAQ */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div 
                className="inline-flex items-center space-x-2 rounded-full px-5 py-2 border border-[#2D3B36]"
                style={{ backgroundColor: '#F5F5F5' }}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#2D3B36' }}></div>
                <span className="text-sm font-medium" style={{ color: '#2D3B36' }}>Frequently Asked Question</span>
              </div>
              
              <h2 className="text-4xl font-bold leading-tight" style={{ color: '#2D3B36' }}>
                Answers to Your Skincare Questions, All in One Place.
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#2D3B36] overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                  >
                    <h3 className="text-base font-medium pr-4" style={{ color: '#2D3B36' }}>
                      {faq.question}
                    </h3>
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 flex-shrink-0" style={{ color: '#2D3B36' }} />
                    ) : (
                      <Plus className="w-5 h-5 flex-shrink-0" style={{ color: '#2D3B36' }} />
                    )}
                  </button>
                  
                  {openIndex === index && (
                    <div className="px-6 pb-4 border-t" style={{ borderColor: '#E5E5E5' }}>
                      <p className="leading-relaxed pt-3 text-sm" style={{ color: '#666' }}>
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
