"use client";

import React from "react";
import { Dog, Globe, Mail, Terminal, MessageSquare } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-ui-white pt-24 pb-12 px-6 md:px-12 border-t-2 border-text-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary flex items-center justify-center brutal-border">
                <Dog size={24} className="text-black fill-black" />
              </div>
              <span className="font-cabinet text-3xl font-extrabold uppercase text-primary">AIBO</span>
            </div>
            <p className="font-satoshi text-gray-400 font-medium">
              Your Agentic Blockchain Pet on Mantle. Real utility, real personality, real ownership.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Globe, href: "#" },
                { Icon: Mail, href: "#" },
                { Icon: Terminal, href: "#" },
                { Icon: MessageSquare, href: "#" }
              ].map(({ Icon, href }, i) => (
                <a 
                  key={i} 
                  href={href} 
                  className="w-10 h-10 bg-[#272727] brutal-border border-gray-600 flex items-center justify-center hover:bg-primary hover:text-black transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Resources", links: ["Docs (GitHub)", "Mantle Hackathon", "Open Source", "Agent Core"] },
            { title: "Community", links: ["Twitter", "Discord", "Instagram", "Moltbook"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Not financial advice", "Trade responsibly"] }
          ].map((col, i) => (
            <div key={i} className="flex flex-col gap-6">
              <h4 className="font-cabinet text-xl font-bold uppercase text-sage">{col.title}</h4>
              <ul className="flex flex-col gap-4 font-satoshi text-gray-400 font-medium">
                {col.links.map((link) => (
                  <li key={link} className="hover:text-primary cursor-pointer text-sm">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[#272727] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p className="font-satoshi text-gray-500 text-sm">
              © 2026 AIBO • Built with ❤️ for the Mantle Ecosystem
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-satoshi text-gray-400 text-xs font-bold uppercase">Mainnet Ready</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
