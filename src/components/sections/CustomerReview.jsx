import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Heading from "../Heading";
import ReviewCard from "../cards/ReviewCard";

gsap.registerPlugin(ScrollTrigger);

const reviewsData = [
  {
    name: "Maxrn Ruell",
    review:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat quia.",
    image: "/assets/plant8.png",
    rating: 5,
  },
  {
    name: "Maxrn Ruell",
    review:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat quia.",
    image: "/assets/plant8.png",
    rating: 5,
  },
  {
    name: "Maxrn Ruell",
    review:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat quia.",
    image: "/assets/plant8.png",
    rating: 5,
  },
];

const CustomerReview = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      // Fade up the section container
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        },
      );

      // Stagger animation for review cards
      gsap.fromTo(
        ".review-card-wrapper",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2, // 0.2 stagger for ReviewCard
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <div ref={sectionRef} className="w-screen px-20 mt-40">
      <Heading title="Customer Review" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto">
        {reviewsData.map((review, index) => (
          <div key={index} className="review-card-wrapper">
            <ReviewCard {...review} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReview;
