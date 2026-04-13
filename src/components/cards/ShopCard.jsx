import React from "react";

const ShopCard = ({
  title = "Trendy House Plant",
  name = "Calathea plant",
  image = "/assets/plant8.png",
}) => {
  return (
    <div className="relative w-74 pt-24">
      {/* Floating image — goes outside the card */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 w-88 h-88 pointer-events-none">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </div>

      {/* Glass Card */}
      <div
        style={{
          // backdropFilter: "blur(5px)",
          // WebkitBackdropFilter: "blur(5px)",
          // background: "rgba(255, 255, 255, 0.07)",
          // border: "1px solid rgba(255, 255, 255, 0.18)",
          // boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        }}
        className="rounded-3xl pt-28 pb-8 px-8  border border-white/20
        bg-white/5
        backdrop-blur-sm
        shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
      >
        {/* Small title */}
        <p className="text-sm text-(--secondary-text) font-light tracking-wide mt-20 mb-1">
          {title}
        </p>

        {/* Plant name + arrow */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl text-(--secondary-text) font-medium tracking-tight">
            {name}
          </h2>
          <span className="text-(--secondary-text) text-lg">›</span>
        </div>

        {/* Buy Now button */}
        <button
          style={{
            border: "1px solid rgba(255, 255, 255, 0.35)",
            background: "transparent",
          }}
          className="px-10 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition-colors duration-200"
        >
          Buy Now
        </button>

        {/* Dots indicator */}
        <div className="flex justify-center gap-1.5 mt-5">
          <span className="w-5 h-1.5 rounded-full bg-white/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
};

export default ShopCard;
