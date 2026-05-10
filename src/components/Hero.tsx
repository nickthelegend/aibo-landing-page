"use client";

import React from "react";
import { NeoButton } from "./NeoButton";
import Image from "next/image";

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 md:px-12 bg-primary dot-pattern border-b-2 border-text-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col items-start gap-6">
          <div className="bg-ui-white brutal-border px-4 py-1 rounded-full font-satoshi font-bold text-sm uppercase tracking-wider brutal-shadow">
            NEW: AI Content Assistant 2.0
          </div>
          
          <h1 className="text-6xl md:text-8xl leading-none">
            UNLEASH <br />
            <span className="text-stroke">CREATIVITY</span> <br />
            WITHOUT LIMITS.
          </h1>
          
          <p className="font-satoshi text-xl md:text-2xl font-medium max-w-lg">
            The next-generation platform for builders, creators, and visionaries who demand precision and speed.
          </p>
          
          <div className="flex flex-wrap gap-6 mt-4">
            <NeoButton variant="primary" size="lg" shadowSize="lg">
              Get Started Now
            </NeoButton>
            <NeoButton variant="white" size="lg" shadowSize="sm">
              Watch Demo
            </NeoButton>
          </div>
        </div>

        {/* Right Content - Browser Mockup */}
        <div className="relative group">
          <div className="bg-ui-white brutal-border rounded-xl brutal-shadow-xl overflow-hidden">
            {/* Browser Header */}
            <div className="bg-text-black h-10 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              <div className="ml-4 flex-1 h-6 bg-charcoal rounded-md opacity-50" />
            </div>
            
            {/* Dashboard Content */}
            <div className="p-4 bg-[#f8f8f8]">
              <div className="relative aspect-[16/10] brutal-border overflow-hidden">
                <Image 
                  src="/dashboard.png" 
                  alt="Dashboard Mockup" 
                  fill 
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-sage brutal-border brutal-shadow -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
          <div className="absolute -top-6 -left-6 w-16 h-16 bg-primary brutal-border brutal-shadow -z-10 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform" />
        </div>
      </div>
    </section>
  );
};
