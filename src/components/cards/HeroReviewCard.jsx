import { Star } from "lucide-react";

const HeroReviewCard = () => {
  return (
    <div
      style={{
        // backdropFilter: "blur(5px)",
        // WebkitBackdropFilter: "blur(5px)",
        // background: "rgba(255, 255, 255, 0.07)",
        // border: "1px solid rgba(255, 255, 255, 0.18)",
        // boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
      }}
      className="max-w-xs p-8 rounded-4xl text-white 
       border border-white/20
        bg-white/5
        backdrop-blur-sm
        shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
    >
      {/* Top Section */}
      <div className="flex items-center gap-4">
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="profile"
          className="w-14 h-14 rounded-full object-cover"
        />

        <div>
          <h3 className="text-lg font-semibold tracking-wide">alena Patel</h3>

          {/* Stars */}
          <div className="flex gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                fill={i < 4 ? "#FACC15" : "transparent"}
                stroke={i < 4 ? "#FACC15" : "#FACC15"}
                strokeWidth={i === 4 ? 1.5 : 0}
                className={i === 4 ? "opacity-60" : ""}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 text-sm text-white/75 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt...
      </p>
    </div>
  );
};

export default HeroReviewCard;