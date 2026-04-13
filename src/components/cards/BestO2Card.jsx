import React, { forwardRef } from 'react';

const BestO2Card = forwardRef((props, ref) => {
  return (
    <div ref={ref} className="relative w-full max-w-6xl mx-auto mt-20">
      <div
        style={{
          background: "rgba(20,35,20,0.7)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
        className="relative flex flex-col md:flex-row items-center justify-between rounded-[60px] pl-8 md:pl-[350px] pr-12 py-16 shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-visible"
      >
        {/* Large Image on Left overflowing */}
        <div className="md:absolute top-1/2 md:-translate-y-1/2 md:left-[-60px] z-10 w-64 h-64 md:w-[450px] md:h-[450px] pointer-events-none mb-10 md:mb-0">
          <img
            src="/assets/plant7.png"
            alt="Best O2 Plants"
            className="w-full h-full object-contain drop-shadow-2xl scale-110"
          />
        </div>

        {/* Content on Right */}
        <div className="flex flex-col gap-6 ml-auto w-full md:max-w-xl z-20">
          <span className="text-xs font-semibold tracking-wider text-white bg-white/10 px-4 py-2 rounded-full w-fit border border-white/10">
            TOP O2 PLANTS
          </span>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            We Have Small And Best O2 Plants Collection's
          </h2>
          
          <p className="text-white/60 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat eius deleniti.
          </p>
          <p className="text-white/60 text-sm leading-relaxed">
            Nisi aut ducimus pariatur expedita assumenda accusantium debitis enim fugiat eius deleniti.
          </p>

          <div className="flex items-center gap-6 mt-4">
            <button
              style={{
                border: "1px solid rgba(255, 255, 255, 0.25)",
                background: "transparent",
              }}
              className="px-10 py-3 rounded-2xl text-white font-medium hover:bg-white/10 transition-colors"
            >
              Explore
            </button>
            <div className="flex items-center gap-3">
              <button className="p-3.5 bg-transparent rounded-full hover:bg-white/10 transition-colors border border-white/20">
                <span className="text-white text-lg leading-none">{"<"}</span>
              </button>
              <button className="p-3.5 bg-transparent rounded-full hover:bg-white/10 transition-colors border border-white/20">
                <span className="text-white text-lg leading-none">{">"}</span>
              </button>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
             <span className="w-8 h-2 rounded-full bg-white/80" />
             <span className="w-2 h-2 rounded-full bg-white/30" />
             <span className="w-2 h-2 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
});

BestO2Card.displayName = "BestO2Card";

export default BestO2Card;
