"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const Community = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-ui-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl mb-8 uppercase leading-tight">
              JOIN THE <br />
              <span className="bg-primary px-2">AIBO PACK</span>
            </h2>
            <p className="font-satoshi text-xl font-bold text-gray-600 mb-12 max-w-lg">
              We're building the future of companion agents. Join thousands of pioneers who are already training their AIBOs on the testnet.
            </p>

            <div className="flex flex-wrap gap-12">
              <div className="flex flex-col">
                <span className="text-4xl font-cabinet font-black">1.2K+</span>
                <span className="font-satoshi font-bold uppercase text-xs tracking-widest opacity-60">On Waitlist</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-cabinet font-black">87</span>
                <span className="font-satoshi font-bold uppercase text-xs tracking-widest opacity-60">Minted on Testnet</span>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-sage/20 brutal-border border-dashed relative">
              <div className="absolute -top-3 left-6 bg-ui-white px-2 font-cabinet text-xs font-bold uppercase">Testimonial</div>
              <p className="font-satoshi font-medium italic text-lg text-charcoal">
                "This is OpenGotchi but actually useful. Finally, a pet that makes me money instead of just asking for food."
              </p>
              <div className="mt-4 font-cabinet font-bold">— Early Tester @ Mantle Hackathon</div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ 
                    rotate: i % 2 === 0 ? [0, 5, 0] : [0, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ duration: 5, delay: i * 0.5, repeat: Infinity }}
                  className="bg-primary brutal-border p-4 brutal-shadow aspect-square flex items-center justify-center relative group"
                >
                  <Image 
                    src="/aibo.png" 
                    alt="AIBO" 
                    width={150} 
                    height={150} 
                    className={`object-contain ${i === 1 ? 'hue-rotate-90' : i === 2 ? 'hue-rotate-180' : i === 3 ? 'hue-rotate-270' : ''}`}
                  />
                  <div className="absolute bottom-2 right-2 bg-ui-white text-[10px] font-black px-1 brutal-border">
                    #000{i + 1}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Badge */}
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-text-black rounded-full flex items-center justify-center p-2 z-10 brutal-border border-primary"
            >
              <Image src="/mantle-logo.png" alt="Mantle" width={80} height={80} className="invert" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
