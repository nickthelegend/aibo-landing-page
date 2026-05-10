"use client";

import React from "react";

interface MarqueeProps {
  items: string[];
  bgColor: string;
  textColor: string;
  direction: "left" | "right";
  speed?: number;
}

const Marquee = ({ items, bgColor, textColor, direction, speed = 30 }: MarqueeProps) => {
  const content = items.join(" ◆ ") + " ◆ ";

  return (
    <div 
      className="marquee-container border-y-[2.5px] border-black py-4"
      style={{ backgroundColor: bgColor }}
    >
      <div 
        className="marquee-track flex items-center"
        style={{ 
          animationDirection: direction === "right" ? "reverse" : "normal",
          animationDuration: `${speed}s`
        }}
      >
        <span 
          className="text-2xl md:text-3xl font-['Cabinet_Grotesk'] font-bold uppercase"
          style={{ color: textColor }}
        >
          {content.repeat(10)}
        </span>
      </div>
    </div>
  );
};

export default Marquee;
