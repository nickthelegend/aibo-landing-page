"use client";

import React from "react";
import { NeoButton } from "./NeoButton";

export const FinalCTA = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-primary dot-pattern border-b-2 border-text-black text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
        <h2 className="text-5xl md:text-7xl leading-tight">
          READY TO <br /> <span className="text-stroke">REVOLUTIONIZE</span> <br /> YOUR WORKFLOW?
        </h2>
        <p className="font-satoshi text-xl md:text-2xl font-bold max-w-2xl">
          Join 50,000+ teams who are building the future with Aibo. No credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 mt-4">
          <NeoButton variant="primary" size="lg" shadowSize="lg">
            Start Free Trial
          </NeoButton>
          <NeoButton variant="white" size="lg" shadowSize="sm">
            Contact Sales
          </NeoButton>
        </div>
      </div>
    </section>
  );
};
