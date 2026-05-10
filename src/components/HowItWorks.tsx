"use client";

import React from "react";
import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Adopt Your AIBO",
    desc: "Mint or buy a Codex-style pet NFT on Mantle. Pay in MNT for early access.",
    color: "border-sage shadow-[0_0_15px_rgba(183,198,194,0.5)]"
  },
  {
    num: "02",
    title: "Fund & Activate",
    desc: "Send MNT / USDM / USDC to your AIBO’s smart wallet. It now has spending power.",
    color: "border-primary shadow-[0_0_15px_rgba(255,225,124,0.5)]"
  },
  {
    num: "03",
    title: "Talk to Your Pet",
    desc: "Voice or text commands → Agent executes on-chain actions instantly.",
    color: "border-ui-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
  },
  {
    num: "04",
    title: "Watch It Grow",
    desc: "Care for it daily. Level up traits. Level up your portfolio as it grows.",
    color: "border-primary shadow-[0_0_15px_rgba(255,225,124,0.5)]"
  }
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 px-6 md:px-12 bg-charcoal text-ui-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-20 text-center uppercase">Get Started.</h2>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-[#272727] hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            {STEPS.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className={`w-24 h-24 rounded-full border-4 ${step.color} bg-charcoal flex items-center justify-center mb-8 z-10 transition-transform group-hover:scale-110`}>
                  <span className="font-cabinet text-3xl font-extrabold">{step.num}</span>
                </div>
                <h4 className="text-2xl mb-4 text-primary uppercase">{step.title}</h4>
                <p className="font-satoshi text-lg text-gray-400 font-medium max-w-sm">
                  {step.desc}
                </p>
                
                {i === 3 && (
                  <div className="mt-6 w-full max-w-[150px] bg-[#272727] h-2 rounded-full overflow-hidden brutal-border border-gray-600">
                    <motion.div 
                      initial={{ width: "20%" }}
                      whileInView={{ width: "90%" }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                      className="h-full bg-primary"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
