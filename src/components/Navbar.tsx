"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b-[2.5px] border-black px-4 md:px-8 py-4 flex items-center justify-between"
    >
      {/* Left - Logo */}
      <div className="flex items-center gap-2">
        <div className="text-2xl">🤖</div>
        <span className="font-['Cabinet_Grotesk'] font-extrabold text-2xl tracking-tighter">
          AIBO
        </span>
      </div>

      {/* Center - Links */}
      <div className="hidden md:flex items-center gap-8">
        {["FEATURES", "PETS", "HOW IT WORKS", "ROADMAP"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/ /g, "-")}`}
            className="font-bold text-sm hover:text-purple-600 transition-colors relative group"
          >
            {item}
            <motion.span 
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
            />
          </a>
        ))}
        <div className="flex items-center gap-2">
          <a href="#start" className="font-bold text-sm hover:text-purple-600 transition-colors">
            JOIN AS A PET OWNER
          </a>
          <span className="bg-[#FF6FD8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full brutal-border brutal-shadow scale-90 -rotate-2">
            NEW
          </span>
        </div>
      </div>

      {/* Right - CTA */}
      <div className="hidden md:block">
        <button className="btn-secondary px-6 py-2 text-sm">
          JOIN WAITLIST
        </button>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden p-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b-[2.5px] border-black p-4 flex flex-col gap-4 md:hidden"
          >
            {["FEATURES", "PETS", "HOW IT WORKS", "ROADMAP"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className="font-bold text-lg"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="flex items-center gap-2">
              <a href="#start" className="font-bold text-lg">
                JOIN AS A PET OWNER
              </a>
              <span className="bg-[#FF6FD8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full brutal-border brutal-shadow">
                NEW
              </span>
            </div>
            <button className="btn-secondary w-full py-3 mt-2">
              JOIN WAITLIST
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
