"use client";

import React from "react";
import { motion } from "framer-motion";

const BRANDS = [
  "ACME CORP", "GLOBEX", "SOYLENT CORP", "INITECH", "UMBRELLA", "Hooli", "STARK IND", "WAYNE ENT"
];

export const Marquee = () => {
  return (
    <section className="bg-charcoal py-8 border-b-2 border-text-black overflow-hidden relative">
      <motion.div 
        className="flex whitespace-nowrap gap-12 items-center"
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <span 
            key={i} 
            className="font-cabinet text-4xl md:text-5xl text-sage opacity-50 font-extrabold uppercase tracking-widest"
          >
            {brand}
          </span>
        ))}
      </motion.div>
    </section>
  );
};
