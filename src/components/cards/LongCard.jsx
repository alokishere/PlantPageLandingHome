import React from "react";
import { ShoppingBag } from "lucide-react";

const LongCard = ({
  image = "/assets/plant1.png",
  title = "For Small Decs Ai Plat",
  description = "Lorem ipsum dolor sit amet...",
  price = "599",
  index = 0,
}) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-30">
      <div
        style={{ flexDirection: isEven ? "row" : "row-reverse" }}
        className="relative flex items-center justify-between rounded-[100px] px-12 border border-white/20 bg-white/5 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-visible"
      >
        {/* IMAGE */}
        <div className="h-89 w-89">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover drop-shadow-2xl scale-160"
          />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-semibold">{title}</h2>

          <p className="text-sm text-white/70 max-w-md leading-relaxed">
            {description}
          </p>

          <p className="text-3xl font-semibold">Rs. {price}/-</p>

          <div className="flex items-center gap-4 mt-2">
            <button className="px-8 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition">
              Explore
            </button>
            <button className="p-3 rounded-xl border border-white/30 hover:bg-white/10 transition">
              <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LongCard;