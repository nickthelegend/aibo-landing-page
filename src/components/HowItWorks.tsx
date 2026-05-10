"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const HowItWorks = () => {
  return (
    <section className="py-24 px-4 bg-white grid-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
            HOW DO YOU <br />
            <span className="text-[#FF5C00] italic">START?</span>
          </h2>
          <div className="mt-4">
            <span className="bg-[#FFE17C] brutal-border px-6 py-2 rounded-full font-bold text-lg rotate-2 inline-block">
              Well, glad you asked!
            </span>
          </div>
          <motion.div 
            animate={{ x: [0, 10, 0], y: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-0 left-10 text-[#FFE17C] hidden lg:block"
          >
             <svg width="40" height="40" viewBox="0 0 100 100">
                <path d="M20 0 L100 40 L20 80 L20 50 L0 50 L0 30 L20 30 Z" fill="currentColor" stroke="black" strokeWidth="2.5" />
              </svg>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: NEW PET OWNER */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true }}
            className="bg-[#FF5C00] brutal-border brutal-shadow-xl rounded-[32px] overflow-hidden flex flex-col h-[520px]"
          >
            <div className="h-[45%] relative bg-[#FF7D33] flex items-center justify-center p-8">
               <div className="relative w-full h-full">
                  <Image src="/aibo.png" alt="New Pet Owner" fill className="object-contain" />
               </div>
               <div className="absolute top-4 right-4 bg-[#1A9E3F] text-white p-4 rounded-full brutal-border brutal-shadow rotate-12 scale-110">
                  <svg width="40" height="40" viewBox="0 0 100 100">
                    <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
                  </svg>
               </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col flex-1">
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase leading-none mb-4">
                NEW PET <br /> OWNER
              </h3>
              <p className="text-white/90 text-lg md:text-xl font-medium mb-8">
                Get your first AI pet for free. Train it, name it, watch it grow. No crypto experience needed — we handle the chain, you get the fun.
              </p>
              <div className="mt-auto">
                <button className="btn-secondary w-full py-4 text-xl flex items-center justify-center gap-3">
                  MINT FOR FREE
                  <span className="bg-[#FFE17C] text-black text-[10px] px-2 py-1 rounded-full font-bold">
                    NO GAS FEES
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: DEFI DEGEN */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true }}
            className="bg-[#1A9E3F] brutal-border brutal-shadow-xl rounded-[32px] overflow-hidden flex flex-col h-[520px]"
          >
             <div className="h-[45%] relative bg-[#26BC51] flex items-center justify-center p-8">
               <div className="relative w-full h-full">
                  <Image src="/aibo.png" alt="DeFi Degen" fill className="object-contain grayscale contrast-125" />
               </div>
               <div className="absolute top-4 right-4 bg-[#FF5C00] text-white p-4 rounded-full brutal-border brutal-shadow -rotate-12 scale-110">
                  <svg width="40" height="40" viewBox="0 0 100 100">
                    <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
                  </svg>
               </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col flex-1">
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase leading-none mb-4">
                DEFI <br /> DEGEN
              </h3>
              <p className="text-white/90 text-lg md:text-xl font-medium mb-8">
                Stake your pets, enter yield battles, bridge cross-chain. AIBO is the DeFi primitive that actually has a personality.
              </p>
              <div className="mt-auto">
                <button className="btn-secondary w-full py-4 text-xl flex items-center justify-center gap-3">
                  EXPLORE YIELD
                  <span className="bg-[#FFE17C] text-black text-[10px] px-2 py-1 rounded-full font-bold">
                    ON MANTLE
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
