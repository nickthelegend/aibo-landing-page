"use client";

import React from "react";
import { Mic, Fingerprint, Wallet, Brain, Smartphone, Gamepad2 } from "lucide-react";

const FEATURES = [
  {
    title: "Voice-First Agent",
    desc: "Say 'AIBO, swap 50 USDM to ETH' → 'BOWWW BOWWW… Done!' + on-chain confirmation.",
    icon: <Mic size={32} />
  },
  {
    title: "Living NFT Pet",
    desc: "Each AIBO is a unique, evolving NFT. Feed it → it grows. Neglect it → stats drop.",
    icon: <Fingerprint size={32} />
  },
  {
    title: "Real Money Moves",
    desc: "Auto-yield farming, Shake-to-Earn rewards, and x402 Card Spending capabilities.",
    icon: <Wallet size={32} />
  },
  {
    title: "Personal Assistant",
    desc: "To-do lists, scheduled updates, remembers your style and past conversations.",
    icon: <Brain size={32} />
  },
  {
    title: "Physical + Digital",
    desc: "ESP32 handheld device or beautiful web/mobile UI. One pet, multiple homes.",
    icon: <Smartphone size={32} />
  },
  {
    title: "Multiplayer Fun",
    desc: "Pet battles, collaborative staking, and a playground where AIBOs trash-talk.",
    icon: <Gamepad2 size={32} />
  }
];

export const FeatureGrid = () => {
  return (
    <section id="features" className="py-24 px-6 md:px-12 bg-primary border-y-2 border-text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl mb-6 uppercase">Built for Utility.</h2>
          <p className="font-satoshi text-xl font-bold max-w-2xl">
            AIBO isn't just a toy. It's a powerful financial agent wrapped in a cute, interactive package.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => (
            <div 
              key={i}
              className="bg-ui-white brutal-border p-8 brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group"
            >
              <div className="w-16 h-16 bg-sage brutal-border flex items-center justify-center mb-6 group-hover:bg-text-black group-hover:text-primary transition-colors">
                {feature.icon}
              </div>
              <h4 className="text-2xl mb-4 uppercase">{feature.title}</h4>
              <p className="font-satoshi text-gray-700 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
