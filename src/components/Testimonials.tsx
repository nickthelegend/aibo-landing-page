"use client";

import React from "react";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "CEO at TechFlow",
    text: "Aibo transformed how we handle our backend operations. The Neo-Brutalist interface is just icing on the cake!",
    avatar: "SJ"
  },
  {
    name: "Marcus Thorne",
    role: "Lead Dev at Globex",
    text: "The integration was flawless. We were up and running in less than 48 hours. Simply incredible performance.",
    avatar: "MT"
  },
  {
    name: "Elena Rodriguez",
    role: "Product Manager",
    text: "Finally a tool that looks as good as it works. The speed and responsiveness are on another level entirely.",
    avatar: "ER"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-sage border-y-2 border-text-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-16 text-center">TRUSTED BY LEADERS.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t, i) => (
            <div 
              key={i}
              className="bg-ui-white brutal-border p-8 brutal-shadow relative"
              style={{
                borderRadius: "0px 48px 0px 48px"
              }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[#ffbc2e] text-[#ffbc2e]" />
                ))}
              </div>
              
              <p className="font-satoshi italic text-lg mb-8 font-medium">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary brutal-border flex items-center justify-center font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold uppercase tracking-tight">{t.name}</div>
                  <div className="text-sm font-medium text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
