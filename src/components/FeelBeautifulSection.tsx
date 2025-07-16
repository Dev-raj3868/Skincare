import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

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

  const categories = [
    { name: 'NEW ARRIVAL', active: true },
    { name: 'CLEANSING', active: false },
    { name: 'ACNE FIGHTER', active: false },
    { name: 'ANTI AGING', active: false },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 md:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold mb-8"
            style={{ color: '#2D3B36' }}
          >
            Feel Beautiful Inside and Out
            <br />
            with Every Product.
          </h2>

          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={category.active ? 'default' : 'outline'}
                className={`px-6 py-2 rounded-full font-medium ${
                  category.active
                    ? 'text-white'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                style={category.active ? { backgroundColor: '#2D3B36' } : {}}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm"
            >
              <CardContent className="p-0">
                {/* Image */}
                <div className="aspect-[3/4] relative overflow-hidden rounded-t-lg bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Product Details - shifted more upward and styled */}
                <div className="-mt-24 mx-3 p-3 bg-white rounded-xl shadow-md relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3
                        className="font-semibold text-sm mb-0.5"
                        style={{ color: '#2D3B36' }}
                      >
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-[10px]">
                        FROM {product.price}
                      </p>
                    </div>

                    {/* Cart Icon with white background */}
                    <Button
                      size="sm"
                      className="rounded-md p-1.5 hover:scale-105 transition-transform bg-white border border-gray-200"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 text-[#2D3B36]" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeelBeautifulSection;
