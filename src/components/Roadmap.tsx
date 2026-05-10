"use client";

import React from "react";

const PHASES = [
  {
    phase: "Phase 1",
    title: "Hackathon MVP",
    items: ["Voice trading integration", "Basic pet interaction", "Mantle Mainnet deployment", "Living NFT core logic"]
  },
  {
    phase: "Phase 2",
    title: "Physical Home",
    items: ["ESP32 handheld device prototype", "Rented compute marketplace", "Mobile App (iOS/Android)", "AI Memory expansion"]
  },
  {
    phase: "Phase 3",
    title: "Ecosystem Expansion",
    items: ["Multiplayer pet battles", "Collaborative staking pools", "Breeding & Marketplace", "Agent marketplace"]
  },
  {
    phase: "Phase 4",
    title: "Mass Adoption",
    items: ["Kickstarter for premium hardware", "Custom hardware cases", "Enterprise API for AIBO", "Global retail partnerships"]
  }
];

export const Roadmap = () => {
  return (
    <section id="roadmap" className="py-24 px-6 md:px-12 bg-sage border-y-2 border-text-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-16 uppercase text-center">Roadmap</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PHASES.map((phase, i) => (
            <div key={i} className="bg-ui-white brutal-border p-8 brutal-shadow relative group">
              <div className="absolute -top-4 -left-4 bg-primary brutal-border px-4 py-1 font-cabinet font-bold brutal-shadow-sm group-hover:-translate-y-1 transition-transform">
                {phase.phase}
              </div>
              
              <h4 className="text-2xl mb-6 mt-4 uppercase font-cabinet">{phase.title}</h4>
              
              <ul className="flex flex-col gap-4">
                {phase.items.map((item, j) => (
                  <li key={j} className="font-satoshi text-sm font-bold flex gap-2">
                    <span className="text-primary">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
