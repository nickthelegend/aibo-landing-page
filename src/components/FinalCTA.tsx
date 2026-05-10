"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const FinalCTA = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* Top Zone - Green */}
      <section className="bg-[#1A9E3F] py-24 px-4 grid-bg-colored relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-[4rem] md:text-[7rem] lg:text-[9rem] font-black uppercase leading-[0.8] mb-0 flex flex-wrap justify-center items-center gap-x-4">
              <span>WE'VE</span> <span>GOT</span>
            </h2>
            <h2 className="text-[4rem] md:text-[7rem] lg:text-[9rem] font-black uppercase leading-[0.8] mt-0 flex flex-wrap justify-center items-center gap-x-4">
              <span>YOUR</span> 
              <span className="relative">
                <span className="opacity-0">B</span>ACK
                <motion.div
                   animate={{ y: [0, -6, 0] }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="absolute left-0 bottom-2 w-[0.8em] h-[0.8em]"
                >
                   <Image src="/aibo.png" alt="B" fill className="object-contain" />
                </motion.div>
              </span>
            </h2>
          </motion.div>
        </div>
        
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 20px, white 20px, white 21px)' }} />
      </section>

      {/* Wave Transition */}
      <div className="bg-[#1A9E3F] w-full h-24 relative -mt-1 flex items-end">
         <svg width="100%" height="100%" viewBox="0 0 1440 100" preserveAspectRatio="none" className="fill-[#FFE17C]">
            <path d="M0,100 C360,0 1080,0 1440,100 L1440,100 L0,100 Z" />
         </svg>
      </div>

      {/* Bottom Zone - Yellow */}
      <section className="bg-[#FFE17C] pb-12 pt-8 px-4 flex flex-col items-center">
        <div className="max-w-7xl w-full">
          {/* Waitlist Form */}
          <div className="flex flex-col items-center mb-24">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 w-full max-w-2xl">
                <input
                  type="email"
                  placeholder="YOUR EMAIL"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white brutal-border brutal-shadow rounded-lg p-6 font-bold text-xl focus:outline-none"
                />
                <button type="submit" className="bg-black text-[#FFE17C] brutal-border brutal-shadow-lg rounded-full px-12 py-6 font-['Cabinet_Grotesk'] font-bold text-xl uppercase whitespace-nowrap hover:scale-105 transition-transform">
                  JOIN THE WAITLIST
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-black mb-4">YOU'RE ON THE LIST! 🎉</div>
                <div className="w-32 h-32 relative mx-auto">
                   <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>
                      <Image src="/aibo.png" alt="Success" fill className="object-contain" />
                   </motion.div>
                </div>
              </motion.div>
            )}
            <p className="mt-6 font-bold opacity-60">🔒 No spam. Just pet drops and battle alerts.</p>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
            <div>
              <h4 className="font-black text-xl mb-6 uppercase">PAGES</h4>
              <ul className="space-y-3 font-bold opacity-70">
                <li><a href="#" className="hover:opacity-100">Home</a></li>
                <li><a href="#pets" className="hover:opacity-100">Pets</a></li>
                <li><a href="#features" className="hover:opacity-100">Features</a></li>
                <li><a href="#roadmap" className="hover:opacity-100">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-6 uppercase">GOOD LINKS</h4>
              <ul className="space-y-3 font-bold opacity-70">
                <li><a href="#" className="hover:opacity-100">Join Waitlist</a></li>
                <li><a href="#" className="hover:opacity-100">Mint a Pet</a></li>
                <li><a href="#" className="hover:opacity-100">View Battles</a></li>
                <li><a href="#" className="hover:opacity-100">Open Petshop</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-6 uppercase">SOCIAL STUFF</h4>
              <ul className="space-y-3 font-bold opacity-70">
                <li><a href="#" className="hover:opacity-100">Twitter/X</a></li>
                <li><a href="#" className="hover:opacity-100">Discord</a></li>
                <li><a href="#" className="hover:opacity-100">Telegram</a></li>
                <li><a href="#" className="hover:opacity-100">Instagram</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-6 uppercase">LEGAL-SHMEGAL</h4>
              <ul className="space-y-3 font-bold opacity-70">
                <li><a href="#" className="hover:opacity-100">Privacy Policy</a></li>
                <li><a href="#" className="hover:opacity-100">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-12 border-t-2 border-black/10">
            <span className="font-bold opacity-50 text-sm">© 2025 AIBO Network. Built on Mantle.</span>
            <div className="flex items-center gap-2">
               <span className="font-black uppercase tracking-widest text-sm">MADE WITH ❤️ ON-CHAIN</span>
            </div>
          </div>
        </div>

        {/* Scattered Stickers */}
        <div className="absolute left-10 bottom-20 text-4xl hidden lg:block opacity-40">🐾</div>
        <div className="absolute right-20 bottom-40 text-4xl hidden lg:block opacity-40">⚡</div>
        <div className="absolute left-1/4 bottom-10 text-4xl hidden lg:block opacity-40">🌙</div>
        <div className="absolute right-1/4 bottom-20 text-4xl hidden lg:block opacity-40">🔥</div>
      </section>
    </div>
  );
};

export default FinalCTA;
