"use client";

import React from "react";
import { NeoButton } from "./NeoButton";
import Image from "next/image";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 md:px-12 bg-primary dot-pattern border-b-2 border-text-black relative overflow-hidden">
      {/* Mantle Logo Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10 pointer-events-none"
          initial={{ 
            x: Math.random() * 1000 - 500, 
            y: Math.random() * 1000 - 500,
            rotate: 0 
          }}
          animate={{ 
            y: [0, -100, 0],
            rotate: 360,
            x: [0, 50, 0]
          }}
          transition={{ 
            duration: 10 + i * 2, 
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + i * 10}%`,
          }}
        >
          <Image src="/mantle-logo.png" alt="Mantle" width={60} height={60} />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="flex flex-col items-start gap-6">
          <div className="bg-ui-white brutal-border px-4 py-1 rounded-full font-satoshi font-bold text-sm uppercase tracking-wider brutal-shadow flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Built for Mantle Turing Test Hackathon
          </div>
          
          <h1 className="text-6xl md:text-8xl leading-none">
            MEET <br />
            <span className="text-stroke">AIBO</span> <br />
            YOUR PET AGENT.
          </h1>
          
          <div className="flex flex-col gap-4">
            <p className="font-satoshi text-xl md:text-2xl font-medium max-w-lg">
              Your Agentic Blockchain Pet on Mantle. A cute, voice-powered AI companion that manages your wallet, executes trades, and grows with you — as a living NFT.
            </p>
            <p className="font-cabinet text-lg font-bold text-charcoal/70 uppercase tracking-widest">
              Real utility. Real personality. Real ownership.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-6 mt-4">
            <NeoButton variant="primary" size="lg" shadowSize="lg">
              Join the Waitlist →
            </NeoButton>
            <NeoButton variant="white" size="lg" shadowSize="sm">
              Browse Pet Shop →
            </NeoButton>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm font-bold opacity-60">
            <span>• Open Source Core</span>
            <span>• Powered by Real Agents</span>
          </div>
        </div>

        {/* Right Content - Bouncing AIBO */}
        <div className="relative flex justify-center items-center">
          <motion.div
            animate={{ 
              y: [0, -40, 0],
              rotate: [0, -5, 5, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-full max-w-md aspect-square"
          >
            <div className="absolute inset-0 bg-sage brutal-border rounded-full brutal-shadow-xl -z-10" />
            <Image 
              src="/aibo.png" 
              alt="AIBO Pet" 
              fill 
              className="object-contain p-8 drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
              priority
            />
          </motion.div>
          
          {/* Decorative Elements */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -bottom-6 -right-6 bg-ui-white brutal-border p-4 brutal-shadow rotate-12"
          >
            <span className="font-cabinet font-bold text-xl">BOWWW! 🐶</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
