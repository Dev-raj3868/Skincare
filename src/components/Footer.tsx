const Footer = () => {
  return (
    <footer
      className="relative overflow-hidden pt-16 pb-72 px-4 md:px-8 lg:px-16"
      style={{ backgroundColor: '#2D3B36' }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-16 items-start py-8 mb-16">
          <div className="space-y-8">
            <h2
              className="text-4xl font-light leading-tight"
              style={{ color: '#E7E8E0' }}
            >
              Join The Skincare
              <br />
              Community Now.
            </h2>
          </div>

          <div className="space-y-4">
            <p
              className="text-sm"
              style={{ color: '#E7E8E0', opacity: 0.8 }}
            >
              Get in Touch
            </p>
            <a
              href="mailto:contact@skincare.com"
              className="text-2xl font-light hover:opacity-80 transition-opacity"
              style={{ color: '#E7E8E0' }}
            >
              contact.skincare.com
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="pt-8 border-t grid md:grid-cols-2 gap-8"
          style={{ borderColor: '#35433E' }}
        >
          <div
            className="flex space-x-12 text-sm"
            style={{ color: '#EFF5E1' }}
          >
            <a href="#" className="hover:opacity-80 transition-opacity">
              Facebook
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              Instagram
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              YouTube
            </a>
          </div>

          <div
            className="flex space-x-12 text-sm md:justify-end"
            style={{ color: '#E7E8E0' }}
          >
            <a href="#" className="hover:opacity-80 transition-opacity">
              Terms of Service
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              Privacy Policy
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              Cookies Policy
            </a>
          </div>
        </div>
      </div>

      {/* SKINCARE Text - Shifted Left, Raised Up */}
      <div className="absolute -bottom-20 left-0 right-0 z-0 pointer-events-none">
        <h1 className="w-screen text-[52vw] md:text-[24vw] font-bold leading-none tracking-tighter uppercase text-white opacity-10 text-left -translate-x-20">
          SKINCARE
        </h1>
      </div>
    </footer>
  );
};

export default Footer;
