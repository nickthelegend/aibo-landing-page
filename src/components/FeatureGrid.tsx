"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const FeatureGrid = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const features = [
    { name: "VOICE AI BATTLES", tags: ["AI VOICE", "ON-CHAIN", "PVP"] },
    { name: "NFT PET MINTING", tags: ["ERC-721", "MANTLE", "RARE DROPS"] },
    { name: "DEFI YIELD FARMING", tags: ["STAKING", "APY", "AUTO-COMPOUND"] },
    { name: "PET TRAINING SYSTEM", tags: ["LEVEL UP", "STATS", "XP"] },
    { name: "COMMUNITY BATTLES", tags: ["TOURNAMENT", "LEADERBOARD", "PRIZES"] },
    { name: "CROSS-CHAIN BRIDGE", tags: ["MULTICHAIN", "BRIDGE", "MANTLE"] },
  ];

  return (
    <section className="py-24 px-4 bg-white grid-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-baseline gap-4 mb-16">
          <h2 className="text-6xl md:text-[8rem] font-black text-[#FFE17C] uppercase tracking-tighter leading-none brutal-border px-4 bg-white">
            DAMN!
          </h2>
          <span className="text-4xl md:text-6xl font-black italic uppercase">
            AIBO CAN DO THIS?
          </span>
          <motion.div 
            animate={{ rotate: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#FFE17C] ml-4"
          >
             <svg width="60" height="60" viewBox="0 0 100 100">
                <path d="M20 0 L100 40 L20 80 L20 50 L0 50 L0 30 L20 30 Z" fill="currentColor" stroke="black" strokeWidth="2.5" />
              </svg>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[40%_55%] gap-12">
          {/* Left Column: Feature Preview */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="relative aspect-[4/5] brutal-border brutal-shadow-xl rounded-3xl overflow-hidden bg-[#5B30F6]">
              {/* Sunburst behind character */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <svg width="100%" height="100%" viewBox="0 0 1000 1000">
                  <g transform="translate(500,500)">
                    {[...Array(12)].map((_, i) => (
                      <line
                        key={i}
                        x1="0" y1="0"
                        x2="1000" y2="0"
                        stroke="white"
                        strokeWidth="10"
                        transform={`rotate(${i * 30})`}
                      />
                    ))}
                  </g>
                </svg>
              </div>
              <Image 
                src="/aibo.png" 
                alt="AIBO Feature" 
                fill 
                className="object-contain p-12 z-10" 
              />
            </div>
            <button className="btn-secondary py-4 text-xl w-full">
              VIEW ALL FEATURES
            </button>
          </motion.div>

          {/* Right Column: Feature List */}
          <div className="flex flex-col">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`
                  flex flex-col md:flex-row md:items-center justify-between py-8 px-4 border-b border-black/15 transition-all duration-200 cursor-pointer
                  ${hoveredIndex === index ? "bg-[#5B30F6] text-white -mx-4 px-8" : "bg-transparent"}
                `}
              >
                <div className="flex items-center gap-4">
                  <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-tight">
                    {feature.name}
                  </h3>
                  <ArrowUpRight 
                    className={`transition-colors ${hoveredIndex === index ? "text-[#FFE17C]" : "text-black"}`} 
                    size={32} 
                  />
                </div>

                <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                  {feature.tags.map((tag, tIndex) => (
                    <span 
                      key={tIndex}
                      className={`
                        px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase border border-black
                        ${hoveredIndex === index ? "bg-white text-black" : "bg-gray-100"}
                      `}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
