"use client";

import React from "react";
import { motion } from "framer-motion";

const Community = () => {
  const testimonials = [
    { 
      quote: "My AIBO pet actually helped me understand DeFi. I went from zero to staking in one week.", 
      author: "@cryptokid.eth", 
      badge: "🐾 PET OWNER",
      rotate: -2
    },
    { 
      quote: "The voice battles are insane. My Spark beat three other pets in a row. Pure serotonin.", 
      author: "@degen_moon", 
      badge: "🔥 BATTLE CHAMP",
      rotate: 3
    },
    { 
      quote: "Minted Luna as a joke and now she's worth 10x. Genuinely didn't expect this to slap.", 
      author: "@nft_collector", 
      badge: "🌙 RARE HOLDER",
      rotate: -3
    },
    { 
      quote: "AIBO is what happens when DeFi and Tamagotchi have a baby. I'm obsessed.", 
      author: "@web3builder", 
      badge: "⚡ BUILDER",
      rotate: 2
    },
    { 
      quote: "My kids learned blockchain through their AIBO pets. Best onboarding tool ever made.", 
      author: "@onchain_dad", 
      badge: "🏆 COMMUNITY",
      rotate: -1
    }
  ];

  return (
    <section className="py-24 px-4 bg-[#5B30F6] diagonal-bg overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, white 10px, white 20px)' }} />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl font-black text-[#FFE17C] uppercase tracking-tighter mb-2">
            KISSIES FROM
          </h2>
          <h3 className="text-4xl md:text-7xl font-black text-white italic uppercase leading-none">
            OUR COMMUNITY
          </h3>
        </div>

        {/* Testimonial Scroll */}
        <div className="w-full overflow-hidden flex gap-8 py-12 -mx-4 px-4 overflow-x-auto no-scrollbar">
          <div className="flex gap-8">
             {testimonials.map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                style={{ rotate: `${t.rotate}deg` }}
                className="min-w-[380px] h-[300px] bg-[#F5F0E8] brutal-border brutal-shadow-xl rounded-2xl p-8 flex flex-col relative overflow-hidden"
              >
                {/* Texture patterns */}
                <div className="absolute left-0 top-0 w-1/3 h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(black 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
                <div className="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

                <p className="text-xl font-medium text-black relative z-10 flex-1 flex items-center">
                  "{t.quote}"
                </p>

                <div className="mt-auto flex items-center justify-between relative z-10">
                  <span className="font-bold text-gray-500">{t.author}</span>
                  <div className="w-20 h-20 relative flex items-center justify-center">
                     {/* Circular Badge */}
                     <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border border-dotted border-black"
                     />
                     <span className="text-[8px] font-black uppercase text-center leading-tight">
                        {t.badge}
                     </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-white font-bold mb-16 self-end mr-8">
           <span>SCROLL</span>
           <span>→</span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {[
            { val: "12,847+", label: "PETS MINTED" },
            { val: "3,291+", label: "ACTIVE TRAINERS" },
            { val: "847 MNT", label: "REWARDS PAID OUT" }
          ].map((stat, i) => (
            <div key={i} className="bg-white brutal-border brutal-shadow rounded-2xl p-8 text-center">
              <div className="text-4xl md:text-5xl font-black mb-2">{stat.val}</div>
              <div className="text-sm font-bold uppercase text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mantle Badge */}
        <div className="mt-20 relative">
           <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-40 h-40 bg-[#FFE17C] rounded-full brutal-border brutal-shadow flex items-center justify-center relative overflow-hidden"
           >
              <div className="text-[10px] font-black text-center uppercase tracking-widest leading-tight p-4">
                 POWERED BY MANTLE ✦ BLOCKCHAIN ✦ PARTNER ✦
              </div>
           </motion.div>
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-4xl">💎</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
