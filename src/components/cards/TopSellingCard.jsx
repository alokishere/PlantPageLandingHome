import React, { forwardRef } from 'react';
import { ShoppingBag } from 'lucide-react';

const TopSellingCard = forwardRef(({ image, name, description, price }, ref) => {
  return (
    <div ref={ref} className="relative w-full pt-16 mt-16 max-w-sm mx-auto">
      {/* Floating image — goes outside the card */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10 w-44 h-44 pointer-events-none">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain drop-shadow-2xl scale-125"
        />
      </div>

      {/* Glass Card */}
      <div
        style={{
          background: "rgba(20,35,20,0.7)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
        className="rounded-[40px] pt-28 pb-8 px-8 flex flex-col items-center text-center shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
      >
        <h2 className="text-2xl text-white font-medium tracking-tight mb-2">
          {name}
        </h2>
        <p className="text-sm text-white/60 font-light mb-6 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center justify-between w-full mt-2 px-2">
          <p className="text-xl font-semibold text-white">{price}</p>
          <button
            style={{
              border: "1px solid rgba(255, 255, 255, 0.25)",
              background: "transparent",
            }}
            className="p-3 rounded-xl hover:bg-white/10 transition-colors duration-200"
          >
            <ShoppingBag size={20} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
});

TopSellingCard.displayName = "TopSellingCard";

export default TopSellingCard;
