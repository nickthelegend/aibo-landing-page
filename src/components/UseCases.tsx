"use client";

import React from "react";
import { NeoButton } from "./NeoButton";

export const UseCases = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-ui-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-16 uppercase">Built for you.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Founders */}
          <div className="bg-sage brutal-border p-10 flex flex-col gap-8 group">
            <div className="bg-ui-white brutal-border px-4 py-1 self-start font-bold text-xs uppercase">Founders</div>
            <h3 className="text-4xl leading-tight">Scale your <br /> vision at <br /> light speed.</h3>
            <p className="font-satoshi font-medium text-lg">Focus on the big picture while we handle the operational heavy lifting.</p>
            <div className="mt-auto">
              <NeoButton variant="white" size="sm">Learn More</NeoButton>
            </div>
          </div>

          {/* Marketers */}
          <div className="bg-primary brutal-border p-10 flex flex-col gap-8 brutal-shadow-lg relative overflow-hidden">
            <div className="bg-ui-white brutal-border px-4 py-1 self-start font-bold text-xs uppercase">Marketers</div>
            <h3 className="text-4xl leading-tight">Create <br /> high-impact <br /> campaigns.</h3>
            <p className="font-satoshi font-medium text-lg text-black/80">AI-driven insights that help you reach the right audience every single time.</p>
            <div className="mt-auto">
              <NeoButton variant="primary" size="sm">Get Tools</NeoButton>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-black/10 rounded-full" />
          </div>

          {/* Developers */}
          <div className="bg-charcoal text-ui-white brutal-border p-10 flex flex-col gap-8">
            <div className="bg-[#272727] brutal-border border-gray-600 px-4 py-1 self-start font-bold text-xs uppercase">Developers</div>
            <h3 className="text-4xl leading-tight text-primary">Build <br /> with the <br /> best APIs.</h3>
            <p className="font-satoshi font-medium text-lg text-gray-400">Robust documentation and SDKs that make integration a complete breeze.</p>
            <div className="mt-auto">
              <NeoButton variant="sage" size="sm">Read Docs</NeoButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
