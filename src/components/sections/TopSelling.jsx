import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Heading from '../Heading';
import TopSellingCard from '../cards/TopSellingCard';

gsap.registerPlugin(ScrollTrigger);

const plantData = [
  { image: "/assets/plant1.png", name: "Calathea plant", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur.", price: "Rs. 359/-" },
  { image: "/assets/plant2.png", name: "Calathea plant", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur.", price: "Rs. 359/-" },
  { image: "/assets/plant3.png", name: "Calathea plant", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur.", price: "Rs. 359/-" },
  { image: "/assets/plant4.png", name: "Calathea plant", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur.", price: "Rs. 359/-" },
  { image: "/assets/plant5.png", name: "Calathea plant", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur.", price: "Rs. 359/-" },
  { image: "/assets/plant6.png", name: "Calathea plant", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur.", price: "Rs. 359/-" },
];

const TopSelling = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Fade up the entire section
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

    // Staggered animation for the cards
    gsap.fromTo(
      ".top-selling-card",
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
  }, { scope: sectionRef });

  return (
    <div ref={sectionRef} className="w-screen px-20 mt-40">
      <Heading
        title="Our Top Selling"
       
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 mt-16 max-w-6xl mx-auto">
        {plantData.map((plant, index) => (
          <div key={index} className="top-selling-card">
            <TopSellingCard {...plant} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSelling;
