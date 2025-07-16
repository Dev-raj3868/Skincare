
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/Hero';
import WhyOurProducts from '../components/WhyOurProducts';
import BestSellingProducts from '../components/BestSellingProducts';
import SingleImageSection from '../components/SingleImageSection';
import FeelBeautifulSection from '../components/FeelBeautifulSection';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial page load animation
    const tl = gsap.timeline();
    
    // Hide main content initially
    gsap.set(mainRef.current, { opacity: 0 });
    
    // After loading screen, reveal page with luxury animation
    setTimeout(() => {
      tl.to('.loading-screen', {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      })
      .set('.loading-screen', { display: 'none' })
      .to(mainRef.current, {
        opacity: 1,
        duration: 1.2,
        ease: "power2.out"
      })
      .from('.hero-content > *', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
      }, "-=0.8");
    }, 2500);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <LoadingScreen />
      <div ref={mainRef} className="min-h-screen bg-white">
        <Hero />
        <WhyOurProducts />
        <BestSellingProducts />
        <SingleImageSection />
        <FeelBeautifulSection />
        <FAQ />
        <Footer />
      </div>
    </>
  );
};

export default Index;
