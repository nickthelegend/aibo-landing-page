"use client";

import React from "react";
import { X, Check } from "lucide-react";

export const ProblemSolution = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-ui-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Problem Card */}
        <div className="bg-[#f4f4f5] border-2 border-dashed border-gray-400 rounded-3xl p-8 md:p-12 opacity-80 flex flex-col gap-8">
          <h3 className="text-3xl text-gray-500">THE STRUGGLE</h3>
          <ul className="flex flex-col gap-6">
            {[
              "Endless manual data entry and repetitive tasks",
              "Fragmented tools that don't talk to each other",
              "Scaling friction that slows down your growth",
              "Lack of clear visibility into performance"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-gray-600 font-satoshi text-lg">
                <div className="mt-1 w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                  <X size={14} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Solution Card */}
        <div className="bg-primary brutal-border rounded-3xl p-8 md:p-12 brutal-shadow-lg flex flex-col gap-8 relative overflow-hidden">
          {/* Decorative accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sage opacity-20 -rotate-45 translate-x-16 -translate-y-16" />
          
          <h3 className="text-3xl text-text-black">THE AIBO WAY</h3>
          <ul className="flex flex-col gap-6">
            {[
              "Automated workflows that save 20+ hours weekly",
              "All-in-one platform for your entire operation",
              "Infinite scalability with our elastic architecture",
              "Real-time analytics and predictive insights"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-text-black font-satoshi font-bold text-lg">
                <div className="mt-1 w-6 h-6 rounded-full bg-text-black flex items-center justify-center shrink-0">
                  <Check size={14} className="text-primary" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
