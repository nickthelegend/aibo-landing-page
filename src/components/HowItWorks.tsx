"use client";

import React from "react";

const STEPS = [
  {
    num: "01",
    title: "Connect Data",
    desc: "Import your existing workflows with one click. We support 200+ integrations.",
    color: "border-sage shadow-[0_0_15px_rgba(183,198,194,0.5)]"
  },
  {
    num: "02",
    title: "Train Model",
    desc: "Our AI learns your unique processes and optimizes them for maximum efficiency.",
    color: "border-primary shadow-[0_0_15px_rgba(255,225,124,0.5)]"
  },
  {
    num: "03",
    title: "Deploy & Scale",
    desc: "Launch your automated operation and watch your metrics soar as you grow.",
    color: "border-ui-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-charcoal text-ui-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-20 text-center">HOW IT WORKS.</h2>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-[#272727] hidden lg:block" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 relative">
            {STEPS.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className={`w-24 h-24 rounded-full border-4 ${step.color} bg-charcoal flex items-center justify-center mb-8 z-10 transition-transform group-hover:scale-110`}>
                  <span className="font-cabinet text-3xl font-extrabold">{step.num}</span>
                </div>
                <h4 className="text-2xl mb-4 text-primary uppercase">{step.title}</h4>
                <p className="font-satoshi text-lg text-gray-400 font-medium max-w-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
