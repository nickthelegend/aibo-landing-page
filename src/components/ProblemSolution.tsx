"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ProblemSolution = () => {
  const steps = [
    { text: "CONNECT WALLET" },
    { text: "MINT YOUR PET" },
    { text: "TRAIN & BATTLE" },
    { text: "EARN REWARDS" },
  ];

  return (
    <section className="relative py-24 px-4 bg-[#FF6FD8] grid-bg-colored overflow-hidden">
      {/* Sunburst background effect */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000">
          <g transform="translate(500,500)">
            {[...Array(24)].map((_, i) => (
              <line
                key={i}
                x1="0" y1="0"
                x2="1000" y2="0"
                stroke="white"
                strokeWidth="2"
                transform={`rotate(${i * 15})`}
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl font-black text-black uppercase tracking-tighter line-through decoration-white/50">
            THE OLD WAY
          </h2>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mt-4 text-white text-5xl"
          >
            ↓
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: The AIBO Way */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white brutal-border brutal-shadow-xl rounded-[40px] p-8 md:p-12 relative z-10">
              <div className="absolute -top-4 -right-4 bg-[#5B30F6] text-white px-4 py-1 font-bold text-sm rotate-6 brutal-border brutal-shadow">
                4 STEPS / ZERO STRESS
              </div>

              <div className="space-y-8 relative">
                {/* Connecting Line */}
                <div className="absolute left-6 top-8 bottom-8 w-1 border-l-2 border-dotted border-[#5B30F6]" />

                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-6 relative"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#5B30F6] flex items-center justify-center text-white z-10 brutal-border">
                      <Check size={24} />
                    </div>
                    <div className="flex-1 bg-white brutal-border brutal-shadow p-4 rounded-xl">
                      <span className="font-['Cabinet_Grotesk'] font-bold text-xl md:text-2xl uppercase">
                        {step.text}
                      </span>
                    </div>
                  </motion.div>
                ))}

                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full border-2 border-dotted border-gray-300 flex items-center justify-center bg-white z-10" />
                  <div className="flex-1 p-4 italic text-gray-400 text-xl font-bold">
                    YOU PROFIT...
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative cursor */}
            <motion.div 
              animate={{ x: [0, 15, 0], y: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 text-[#FFE17C] z-20 hidden md:block"
            >
               <svg width="60" height="60" viewBox="0 0 100 100">
                <path d="M20 0 L100 40 L20 80 L20 50 L0 50 L0 30 L20 30 Z" fill="currentColor" stroke="black" strokeWidth="2.5" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Right Column: Info Card */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#5B30F6] brutal-border brutal-shadow-yellow rounded-3xl p-10 md:p-16 text-white"
          >
            <h3 className="text-4xl md:text-6xl font-black mb-4">
              OLD WAY IS <br />
              <span className="text-[#FFE17C] italic">DEAD & BURIED</span>
            </h3>
            <p className="text-xl md:text-2xl font-medium leading-relaxed text-white/90">
              Old NFT pets were static jpegs with no personality, no utility, and zero rewards. 
              They were abandoned projects in your wallet. <br /><br />
              AIBO changes everything with on-chain AI. Your pet lives, breathes, and works for you 24/7 on Mantle.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
