import React, { forwardRef } from 'react';
import { Star } from 'lucide-react';

const ReviewCard = forwardRef(({ name, review, image, rating }, ref) => {
  return (
    <div
      ref={ref}
      style={{
        background: "rgba(20,35,20,0.7)",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
      className="rounded-[40px] px-8 py-10 flex flex-col items-center text-center shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
    >
      <div className="w-24 h-24 rounded-full border border-white/20 overflow-hidden mb-5">
        <img src={image} alt={name} className="w-full h-full object-cover bg-white/5" />
      </div>
      <h3 className="text-xl font-medium text-white mb-3">{name}</h3>
      <div className="flex items-center gap-1.5 mb-5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            fill={i < rating ? "white" : "transparent"}
            className={i < rating ? "text-white" : "text-white/30"}
          />
        ))}
      </div>
      <p className="text-sm text-white/60 font-light leading-loose">
        {review}
      </p>
    </div>
  );
});

ReviewCard.displayName = "ReviewCard";

export default ReviewCard;
