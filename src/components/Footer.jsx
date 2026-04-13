import React, { useRef } from 'react';
// import { Facebook, Twitter, Linkedin } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 95%" },
      }
    );
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="w-screen relative mt-32 px-5 pb-5">
      <div 
        className="w-full pt-20 pb-8 px-20 rounded-[60px]"
        style={{
          background: "rgba(20,35,20,0.7)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-16">
          {/* Left - Logo & Socials */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-white mb-6">Planto.</h2>
            <p className="text-white/60 mb-8 max-w-sm leading-relaxed">
              We help you find your dream plant and make your room look beautiful.
            </p>
         
          </div>

          {/* Middle - Quick Links */}
          <div className="flex-1 md:ml-12">
            <h3 className="text-xl font-semibold text-white mb-8">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Types of plants</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>

          {/* Right - Newsletter */}
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-8">For Every Update</h3>
            <div className="flex flex-col gap-4">
              <div 
                className="flex rounded-2xl overflow-hidden p-2"
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                }}
              >
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-transparent px-4 py-2 text-white outline-none w-full placeholder:text-white/40"
                />
                <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8 flex justify-center items-center text-center">
          <p className="text-white/40 text-sm">planto © all right reserve</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;