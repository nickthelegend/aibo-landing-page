"use client";

import React from "react";
import Image from "next/image";
import { NeoButton } from "./NeoButton";
import { motion } from "framer-motion";

const PETS = [
  { name: "Spark", type: "Trader Dog", color: "bg-primary" },
  { name: "Luna", type: "Yield Cat", color: "bg-sage" },
  { name: "Byte", type: "Robot Fox", color: "bg-charcoal text-ui-white" },
  { name: "Mochi", type: "Savings Bear", color: "bg-primary" },
  { name: "Nova", type: "DeFi Dragon", color: "bg-sage" },
  { name: "Pixel", type: "NFT Bunny", color: "bg-charcoal text-ui-white" },
];

export const PetGallery = () => {
  return (
    <section id="shop" className="py-24 px-6 md:px-12 bg-ui-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl md:text-6xl mb-6 uppercase">Choose Your Companion</h2>
            <p className="font-satoshi text-xl font-bold max-w-xl text-gray-600">
              Each AIBO is a unique, evolving NFT with its own personality and financial skills.
            </p>
          </div>
          <NeoButton variant="primary" size="lg">
            Explore All Pets in Shop →
          </NeoButton>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PETS.map((pet, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`brutal-border p-6 brutal-shadow-lg ${pet.color} flex flex-col gap-6 relative overflow-hidden group`}
            >
              <div className="absolute top-4 right-4 bg-ui-white text-text-black brutal-border px-2 py-1 text-xs font-bold brutal-shadow-sm z-10">
                GEN 1
              </div>
              
              <div className="bg-ui-white/20 brutal-border aspect-square relative overflow-hidden flex items-center justify-center p-4">
                <div className="relative w-full h-full group-hover:scale-110 transition-transform duration-300">
                  <Image 
                    src="/aibo.png" 
                    alt={pet.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-3xl uppercase font-cabinet mb-1">{pet.name}</h4>
                <p className="font-satoshi font-bold opacity-80 uppercase tracking-widest text-sm">{pet.type}</p>
              </div>

              <div className="flex justify-between items-center mt-auto border-t-2 border-current pt-4">
                <span className="font-cabinet font-bold">0.5 MNT</span>
                <button className="font-satoshi font-black hover:underline">ADOPT →</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
