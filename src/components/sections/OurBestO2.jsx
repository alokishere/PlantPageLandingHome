import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BestO2Card from '../cards/BestO2Card';

gsap.registerPlugin(ScrollTrigger);

const OurBestO2 = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      }
    );
  }, { scope: sectionRef });

  return (
    <div className="w-screen px-20 mt-40 pb-10">
      <BestO2Card ref={sectionRef} />
    </div>
  );
};

export default OurBestO2;
