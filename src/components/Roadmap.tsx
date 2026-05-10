"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const Roadmap = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const phases = [
    {
      title: "PHASE 1 — PET GENESIS",
      status: "LIVE",
      statusColor: "#1A9E3F",
      details: "AI pets are live on Mantle testnet. Mint your first companion. Basic training mechanics deployed. 847 early adopters already have pets."
    },
    {
      title: "PHASE 2 — BATTLE ARENAS",
      status: "IN PROGRESS",
      statusColor: "#FFE17C",
      details: "On-chain PvP battle system. Voice AI integration for battle narration. Tournament brackets with MNT prize pools. ETA: Q2 2025."
    },
    {
      title: "PHASE 3 — DEFI INTEGRATION",
      status: "COMING SOON",
      statusColor: "#FFFFFF",
      details: "Pet staking vaults. Yield farming via pet activities. Cross-chain bridge to Ethereum. NFT collateral for micro-loans. ETA: Q3 2025."
    },
    {
      title: "PHASE 4 — ECOSYSTEM",
      status: "COMING SOON",
      statusColor: "#FFFFFF",
      details: "AIBO governance token launch. Pet breeding mechanics. Marketplace for rare pets. SDK for third-party pet integration. ETA: Q4 2025."
    }
  ];

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-baseline mb-16">
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter">
            ROADMAP
          </h2>
          <div className="text-4xl">👀</div>
        </div>

        <div className="border-t-[1.5px] border-black/15">
          {phases.map((phase, index) => (
            <div key={index} className="border-b-[1.5px] border-black/15">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full py-8 flex items-center justify-between group"
              >
                <div className="flex items-center gap-6">
                  <h3 className="text-xl md:text-2xl font-black uppercase text-left">
                    {phase.title}
                  </h3>
                  <span 
                    className="hidden md:inline-block px-3 py-1 text-[10px] font-bold brutal-border brutal-shadow"
                    style={{ backgroundColor: phase.statusColor }}
                  >
                    {phase.status}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  {openIndex === index ? <Minus size={32} /> : <Plus size={32} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8">
                       <p className="text-lg md:text-xl font-medium leading-relaxed">
                          {phase.details}
                       </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Decorative arrow */}
        <motion.div 
          animate={{ x: [0, 10, 0], y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mt-12 text-[#FFE17C]"
        >
           <svg width="40" height="40" viewBox="0 0 100 100">
            <path d="M20 0 L100 40 L20 80 L20 50 L0 50 L0 30 L20 30 Z" fill="currentColor" stroke="black" strokeWidth="2.5" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};

export default Roadmap;
