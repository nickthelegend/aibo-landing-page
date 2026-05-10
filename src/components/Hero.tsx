"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["TRADERS", "COLLECTORS", "DEGENS", "BUILDERS"];

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const PetCard = ({ name, color, rotate, x, y, image }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.05 }}
      style={{ left: x, top: y, backgroundColor: color }}
      className="absolute hidden lg:flex flex-col items-center p-4 brutal-border brutal-shadow-xl rounded-2xl w-[140px] z-10"
    >
      <div className="w-20 h-20 relative mb-4">
         <Image src="/aibo.png" alt={name} fill className="object-contain" />
      </div>
      <div className="bg-black text-white font-bold text-xs px-3 py-1 rounded-full uppercase">
        {name}
      </div>
    </motion.div>
  );

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 flex flex-col items-center justify-center grid-bg overflow-hidden">
      {/* AI Pet Cards */}
      <PetCard name="SPARK" color="#5B30F6" rotate={-8} x="10%" y="20%" />
      <PetCard name="LUNA" color="#FFE17C" rotate={8} x="80%" y="25%" />

      {/* Decorative Elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-[15%] left-[5%] text-orange-500 opacity-20 lg:opacity-100"
      >
        <svg width="80" height="80" viewBox="0 0 100 100">
          <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
        </svg>
      </motion.div>

      <motion.div 
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-[20%] left-[8%] text-green-500 font-black text-4xl hidden lg:block"
      >
        {">>>"}
      </motion.div>

      <div className="absolute top-[30%] left-[20%] text-red-500 hidden lg:block">
        <svg width="40" height="40" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="10" fill="none" />
        </svg>
      </div>

      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-[40%] right-[10%] text-yellow-500 hidden lg:block"
      >
        <svg width="40" height="40" viewBox="0 0 100 100">
          <path d="M20 0 L100 40 L20 80 L20 50 L0 50 L0 30 L20 30 Z" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Main Heading */}
      <div className="text-center z-20 max-w-6xl">
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-[3.5rem] md:text-[6rem] lg:text-[8rem] leading-[0.9] font-black"
        >
          MEET YOUR
        </motion.h1>
        
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-4 text-[3.5rem] md:text-[6rem] lg:text-[8rem] leading-[0.9] font-black"
        >
          <span className="bg-[#FF6FD8] text-white px-4 brutal-border brutal-shadow-lg">AI</span>
          <div className="w-16 h-16 md:w-24 md:h-24 relative inline-block mx-2">
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-full h-full"
            >
              <Image src="/aibo.png" alt="AIBO" fill className="object-contain" />
            </motion.div>
          </div>
          <span>COMPANION</span>
        </motion.div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 text-[3.5rem] md:text-[6rem] lg:text-[8rem] leading-[0.9] font-black mt-2"
        >
          <span>ON</span>
          <span className="bg-[#5B30F6] text-white px-6 brutal-border brutal-shadow-lg">MANTLE</span>
        </motion.div>

        {/* Animated Role Text */}
        <div className="h-[4rem] md:h-[6rem] lg:h-[8rem] mt-4 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={roleIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              className="text-[#FF6FD8] italic text-[3.5rem] md:text-[6rem] lg:text-[8rem] font-black"
            >
              {roles[roleIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-lg md:text-xl font-medium max-w-lg mx-auto"
        >
          Raise, train, and battle your AI pet. Earn rewards on Mantle blockchain.
        </motion.p>

        {/* CTA Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="btn-primary px-10 py-4 text-xl flex items-center gap-3">
            JOIN WAITLIST
            <span className="bg-black text-white text-[10px] px-2 py-1 rounded-full font-bold scale-90">
              FREE MINT
            </span>
          </button>
          <button className="btn-secondary px-10 py-4 text-xl">
            VIEW PETS
          </button>
        </motion.div>
      </div>

      {/* Bottom Strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#5B30F6] border-y-[2.5px] border-black py-4 z-10 overflow-hidden">
        <div className="flex items-center justify-center gap-8 text-white font-bold tracking-widest uppercase text-sm">
          <span>POWERED BY MANTLE</span>
          <span className="opacity-50">✦</span>
          <span>AI AGENTS</span>
          <span className="opacity-50">✦</span>
          <span>ON-CHAIN PETS</span>
          <span className="opacity-50">✦</span>
          <span>BATTLE ARENA</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
