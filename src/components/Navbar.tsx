"use client";

import React from "react";
import { NeoButton } from "./NeoButton";
import { Dog } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-primary border-b-2 border-text-black z-50 flex items-center justify-between px-6 md:px-12">
      {/* Logo */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 bg-text-black flex items-center justify-center brutal-border group-hover:rotate-6 transition-transform">
          <Dog size={24} className="text-primary fill-primary" />
        </div>
        <span className="font-cabinet text-2xl font-extrabold uppercase">AIBO</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {[
          { name: "Features", href: "#features" },
          { name: "How It Works", href: "#how-it-works" },
          { name: "Pet Shop", href: "#shop" },
          { name: "Docs", href: "https://github.com" }
        ].map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="font-satoshi font-bold hover:underline decoration-2 underline-offset-4"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center gap-4">
        <NeoButton variant="primary" size="sm">
          Join Waitlist
        </NeoButton>
      </div>
    </nav>
  );
};
