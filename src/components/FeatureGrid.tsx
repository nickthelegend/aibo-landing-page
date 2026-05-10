"use client";

import React from "react";
import { Layers, Zap, Shield, Cpu, BarChart, Users } from "lucide-react";

const FEATURES = [
  {
    title: "AI Integration",
    desc: "Seamlessly connect your existing stack with our advanced AI orchestrator.",
    icon: <Cpu size={32} />
  },
  {
    title: "Instant Scaling",
    desc: "Infrastructure that grows with you, from 1 to 100 million users without a hitch.",
    icon: <Zap size={32} />
  },
  {
    title: "Bank-Grade Security",
    desc: "We protect your data like it's our own with end-to-end encryption.",
    icon: <Shield size={32} />
  },
  {
    title: "Modular Core",
    desc: "Build exactly what you need with our LEGO-like block architecture.",
    icon: <Layers size={32} />
  },
  {
    title: "Team Sync",
    desc: "Collaboration tools designed for the modern distributed workforce.",
    icon: <Users size={32} />
  },
  {
    title: "Deep Analytics",
    desc: "Understand your users better than they understand themselves.",
    icon: <BarChart size={32} />
  }
];

export const FeatureGrid = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-primary border-y-2 border-text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl mb-6">UNMATCHED POWER.</h2>
          <p className="font-satoshi text-xl font-bold max-w-2xl">
            Everything you need to build the future of software, packed into one high-performance interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => (
            <div 
              key={i}
              className="bg-ui-white brutal-border p-8 brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group"
            >
              <div className="w-16 h-16 bg-sage brutal-border flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                {feature.icon}
              </div>
              <h4 className="text-2xl mb-4 uppercase">{feature.title}</h4>
              <p className="font-satoshi text-gray-700 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
