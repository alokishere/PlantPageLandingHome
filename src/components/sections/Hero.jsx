import React from "react";
import HeroReviewCard from "../cards/HeroReviewCard";
import ShopCard from "../cards/ShopCard";

const Hero = () => {
  return (
    <div className="h-[80vh] flex items-center justify-between px-20">
      <div className="left pt-32">
        <h1 className="text-8xl font-semibold shrink-0 ">Breath Natureal</h1>
        <p className="text-md">
          Lorem sdss ipsum dolor sit amet consectetur adipisicing elit. Tempora
          voluptas laboriosam <br /> cupiditate mollitia suscipit quo at, ex
          ipsum alok is creating this
        </p>
        <div className="flex items-center gap-5 mt-5">
          <button className="border rounded-lg text-xl px-8 py-1.5  ">
            Exlpore
          </button>
          <button className="flex items-center gap-2">
            <p className="h-10 w-10 overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src="/icons/play.png"
                alt="play"
              />
            </p>
            <p className="text-sm">Live Demo</p>
          </button>
        </div>
        <div className="mt-40">
          <HeroReviewCard />
        </div>
      </div>

      <div className="right h-[80vh] flex items-center justify-center">
        <div className="">
          <ShopCard
            title="Trendy House Plant"
            name="Calathea plant"
            image="/assets/plant1.png"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
