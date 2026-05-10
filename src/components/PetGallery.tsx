"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const PetGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const pets = [
    { name: "SPARK", type: "FIRE TYPE", desc: "AI BATTLE COMPANION — TRAIN TO EARN", price: "0.1 MNT", color: "#FF5C00", rarity: "RARE" },
    { name: "LUNA", type: "MOON SPIRIT", desc: "ELEGANT & DEADLY AI STRATEGIST", price: "0.15 MNT", color: "#5B30F6", rarity: "EPIC" },
    { name: "BYTE", type: "CYBER BEAST", desc: "FASTEST ON-CHAIN BATTLE AGENT", price: "0.05 MNT", color: "#2563EB", rarity: "UNCOMMON" },
    { name: "NOVA", type: "STAR CHILD", desc: "LEGENDARY COSMIC YIELD AGENT", price: "0.25 MNT", color: "#FF6FD8", rarity: "LEGENDARY" },
    { name: "GLITCH", type: "HACKER PET", desc: "ANOMALY IN THE MANTLE NETWORK", price: "0.1 MNT", color: "#171E19", rarity: "RARE" },
    { name: "PIXEL", type: "RETRO RANGER", desc: "CLASSIC 8-BIT AI COMPANION", price: "0.03 MNT", color: "#FFE17C", rarity: "COMMON" },
  ];

  const nextPet = () => setCurrentIndex((prev) => (prev + 1) % pets.length);
  const prevPet = () => setCurrentIndex((prev) => (prev - 1 + pets.length) % pets.length);

  return (
    <section className="py-24 px-4 bg-[#1A9E3F] grid-bg-colored overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-[#FFE17C] uppercase brutal-border px-8 py-2 bg-white inline-block mb-4">
            YOUR AI PETS
          </h2>
          <div className="bg-black text-white px-8 py-2 brutal-border brutal-shadow-yellow inline-block">
            <span className="font-bold text-lg">CHOOSE YOUR COMPANION</span>
          </div>
        </div>

        <div className="relative w-full flex items-center justify-center gap-8 py-12">
          {/* Controls */}
          <button 
            onClick={prevPet}
            className="w-16 h-16 rounded-full bg-white border-[2.5px] border-black brutal-shadow flex items-center justify-center hover:scale-110 transition-transform z-20"
          >
            <ChevronLeft size={32} />
          </button>

          {/* Carousel */}
          <div className="relative w-full max-w-[400px] aspect-[4/5]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full h-full bg-white brutal-border brutal-shadow-xl rounded-3xl overflow-hidden flex flex-col"
              >
                {/* Bento Grid Layout */}
                <div className="grid grid-cols-2 grid-rows-2 h-full">
                  <div className="col-span-1 row-span-1 border-r-[1.5px] border-b-[1.5px] border-black flex items-center justify-center relative p-4" style={{ backgroundColor: pets[currentIndex].color }}>
                    <Image src="/aibo.png" alt={pets[currentIndex].name} fill className="object-contain p-4" />
                  </div>
                  <div className="col-span-1 row-span-1 border-b-[1.5px] border-black flex flex-col p-4 bg-[#5B30F6] text-white">
                    <span className="text-[10px] font-bold opacity-70">ON MANTLE</span>
                    <span className="text-xs md:text-sm font-black uppercase mt-auto">{pets[currentIndex].type}</span>
                  </div>
                  <div className="col-span-1 row-span-1 border-r-[1.5px] border-black p-4 flex items-center bg-white">
                    <p className="text-xs font-bold leading-tight uppercase">{pets[currentIndex].desc}</p>
                  </div>
                  <div className="col-span-1 row-span-1 bg-[#FFE17C] p-4 flex flex-col items-center justify-center gap-2">
                    <span className="text-sm font-black">{pets[currentIndex].price}</span>
                    <button className="bg-black text-white text-[10px] px-3 py-1 font-bold brutal-border">
                      MINT NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
               <h3 className="text-5xl font-black text-white uppercase drop-shadow-[4px_4px_0px_#000]">
                  {pets[currentIndex].name}
               </h3>
            </div>
          </div>

          <button 
            onClick={nextPet}
            className="w-16 h-16 rounded-full bg-white border-[2.5px] border-black brutal-shadow flex items-center justify-center hover:scale-110 transition-transform z-20"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        <button className="btn-secondary px-12 py-4 text-xl mt-12 brutal-shadow-xl">
          VIEW ALL PETS
        </button>
      </div>
    </section>
  );
};

export default PetGallery;
