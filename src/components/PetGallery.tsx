"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const pets = [
  { name: "SPARK", type: "FIRE TYPE", desc: "AI BATTLE COMPANION — TRAIN TO EARN", price: "0.1 MNT", color: "#FF5C00", rarity: "RARE" },
  { name: "LUNA", type: "MOON SPIRIT", desc: "ELEGANT & DEADLY AI STRATEGIST", price: "0.15 MNT", color: "#5B30F6", rarity: "EPIC" },
  { name: "BYTE", type: "CYBER BEAST", desc: "FASTEST ON-CHAIN BATTLE AGENT", price: "0.05 MNT", color: "#2563EB", rarity: "UNCOMMON" },
  { name: "NOVA", type: "STAR CHILD", desc: "LEGENDARY COSMIC YIELD AGENT", price: "0.25 MNT", color: "#FF6FD8", rarity: "LEGENDARY" },
  { name: "GLITCH", type: "HACKER PET", desc: "ANOMALY IN THE MANTLE NETWORK", price: "0.1 MNT", color: "#171E19", rarity: "RARE" },
  { name: "PIXEL", type: "RETRO RANGER", desc: "CLASSIC 8-BIT AI COMPANION", price: "0.03 MNT", color: "#FFE17C", rarity: "COMMON" },
];

export default function PetGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((currentIndex + 1) % pets.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + pets.length) % pets.length);

  return (
    <section id="pets" className="grid-bg-colored" style={{ background: "#1A9E3F", padding: "100px 32px", position: "relative", overflow: "hidden" }}>
      
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 64, position: "relative", zIndex: 2 }}>
        <div style={{ display: "inline-flex", gap: 8, alignItems: "center", background: "#FFE17C", border: "2.5px solid #000", padding: "8px 24px", borderRadius: 4, transform: "rotate(-1deg)" }}>
          <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 3rem)", textTransform: "uppercase" }}>YOUR AI PETS</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <span style={{ background: "#000", color: "#fff", padding: "6px 20px", border: "2px solid #000", fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>CHOOSE YOUR COMPANION</span>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        
        {/* Nav Buttons */}
        <button onClick={prev} style={{
          position: "absolute", left: 0, zIndex: 10,
          background: "#fff", border: "2.5px solid #000", borderRadius: "50%",
          width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "4px 4px 0px #000", cursor: "pointer"
        }} className="hover:scale-110 transition-transform hidden md:flex">
          <ChevronLeft size={32} />
        </button>

        <button onClick={next} style={{
          position: "absolute", right: 0, zIndex: 10,
          background: "#fff", border: "2.5px solid #000", borderRadius: "50%",
          width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "4px 4px 0px #000", cursor: "pointer"
        }} className="hover:scale-110 transition-transform hidden md:flex">
          <ChevronRight size={32} />
        </button>

        {/* Carousel Content */}
        <div style={{ width: "100%", maxWidth: 500, position: "relative" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{
                background: "#fff",
                border: "2.5px solid #000",
                boxShadow: "15px 15px 0px #000",
                borderRadius: 24,
                overflow: "hidden",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "1fr 1fr",
                aspectRatio: "1/1",
              }}
            >
              {/* Pet Image Zone */}
              <div style={{
                background: pets[currentIndex].color,
                borderRight: "2.5px solid #000",
                borderBottom: "2.5px solid #000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
                position: "relative",
              }}>
                 <div style={{ position: "relative", width: "100%", height: "100%" }}>
                    <Image src="/aibo.png" alt={pets[currentIndex].name} fill style={{ objectFit: "contain" }} />
                 </div>
              </div>

              {/* Type Zone */}
              <div style={{
                background: "#5B30F6",
                borderBottom: "2.5px solid #000",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#fff",
              }}>
                <span style={{ fontSize: "0.7rem", fontWeight: 700, opacity: 0.8 }}>ON MANTLE</span>
                <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800, fontSize: "1.2rem", lineHeight: 1.1 }}>{pets[currentIndex].type}</span>
              </div>

              {/* Desc Zone */}
              <div style={{
                background: "#ffffff",
                borderRight: "2.5px solid #000",
                padding: 24,
                display: "flex",
                alignItems: "center",
              }}>
                <p style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase", lineHeight: 1.4 }}>
                  {pets[currentIndex].desc}
                </p>
              </div>

              {/* Price & Mint Zone */}
              <div style={{
                background: "#FFE17C",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}>
                <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800, fontSize: "1.2rem" }}>{pets[currentIndex].price}</span>
                <button style={{
                  background: "#000",
                  color: "#fff",
                  border: "2px solid #000",
                  padding: "6px 16px",
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  borderRadius: 4,
                  cursor: "pointer",
                }}>MINT NOW</button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Label under card */}
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <h3 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "3.5rem",
              color: "#fff",
              textShadow: "4px 4px 0px #000",
              margin: 0,
            }}>{pets[currentIndex].name}</h3>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 64 }}>
        <button className="btn-secondary" style={{ padding: "16px 40px", fontSize: "1.1rem" }}>
          VIEW ALL PETS
        </button>
      </div>

      {/* Mobile Nav */}
      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 32 }} className="md:hidden">
         <button onClick={prev} style={{
          background: "#fff", border: "2.5px solid #000", borderRadius: "50%",
          width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "3px 3px 0px #000",
        }}>
          <ChevronLeft size={24} />
        </button>
        <button onClick={next} style={{
          background: "#fff", border: "2.5px solid #000", borderRadius: "50%",
          width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "3px 3px 0px #000",
        }}>
          <ChevronRight size={24} />
        </button>
      </div>

    </section>
  );
}
