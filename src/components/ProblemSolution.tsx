"use client";

import React from "react";
import { X, Check } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export const ProblemSolution = () => {
  return (
    <section id="why-aibo" className="py-24 px-6 md:px-12 bg-ui-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Problem Side - Sad AIBO */}
        <div className="flex flex-col gap-8 order-2 md:order-1">
          <div className="relative aspect-square w-full max-w-md mx-auto">
            <motion.div
              animate={{ 
                opacity: [0.6, 0.4, 0.6],
                scale: [1, 0.98, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-gray-100 brutal-border rounded-3xl -z-10"
            />
            <motion.div
              animate={{ 
                y: [0, 5, 0],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full p-12 grayscale"
            >
              <Image 
                src="/aibo-sad.png" 
                alt="Sad AIBO" 
                fill 
                className="object-contain"
              />
            </motion.div>
            
            {/* Low Energy Label */}
            <div className="absolute top-4 left-4 bg-text-black text-ui-white brutal-border px-3 py-1 font-cabinet text-xs brutal-shadow-sm">
              STATUS: LOW ENERGY ⚠️
            </div>
          </div>
          
          <div className="bg-[#f4f4f5] border-2 border-dashed border-gray-400 rounded-3xl p-8 opacity-80">
            <h3 className="text-2xl text-gray-500 mb-6 font-cabinet">THE OLD WAY</h3>
            <ul className="flex flex-col gap-4">
              {[
                "Tired of boring, static wallets?",
                "Agents that disappear when you close the tab",
                "Crypto that just sits there doing nothing",
                "Zero personality, zero connection"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 font-satoshi">
                  <div className="mt-1 w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                    <X size={12} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Solution Side */}
        <div className="flex flex-col gap-8 order-1 md:order-2">
          <div className="flex flex-col gap-6">
            <h2 className="text-5xl md:text-6xl uppercase leading-tight">
              YOUR AI NEEDS <br />
              <span className="bg-primary px-2">A BODY</span>
            </h2>
            <p className="text-xl md:text-2xl font-medium text-charcoal">
              AIBO turns your crypto into a living pet that lives in your pocket, manages your wallet, and never ghosts you.
            </p>
          </div>

          <div className="bg-primary brutal-border rounded-3xl p-8 md:p-12 brutal-shadow-lg flex flex-col gap-8 relative overflow-hidden">
            <h3 className="text-3xl text-text-black">AIBO COMPANION</h3>
            <ul className="flex flex-col gap-6">
              {[
                "Speaks, listens, and remembers you",
                "Trades, stakes, and compounds on Mantle",
                "Grows and evolves as a living NFT",
                "Available on web, mobile, and hardware"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-text-black font-satoshi font-bold text-lg">
                  <div className="mt-1 w-6 h-6 rounded-full bg-text-black flex items-center justify-center shrink-0">
                    <Check size={14} className="text-primary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
