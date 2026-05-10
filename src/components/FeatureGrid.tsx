"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const features = [
  { name: "VOICE AI BATTLES", tags: ["AI VOICE", "ON-CHAIN", "PVP"] },
  { name: "NFT PET MINTING", tags: ["ERC-721", "MANTLE", "RARE DROPS"] },
  { name: "DEFI YIELD FARMING", tags: ["STAKING", "APY", "AUTO-COMPOUND"] },
  { name: "PET TRAINING SYSTEM", tags: ["LEVEL UP", "STATS", "XP"] },
  { name: "COMMUNITY BATTLES", tags: ["TOURNAMENT", "LEADERBOARD", "PRIZES"] },
  { name: "CROSS-CHAIN BRIDGE", tags: ["MULTICHAIN", "BRIDGE", "MANTLE"] },
];

export default function FeatureGrid() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="features" className="grid-bg" style={{ background: "#fff", padding: "80px 32px", position: "relative" }}>
      
      {/* Header */}
      <div style={{ maxWidth: 1100, margin: "0 auto 48px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <span style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(3rem, 7vw, 6rem)",
            color: "#FFE17C",
            textTransform: "uppercase",
            lineHeight: 1,
            background: "#000",
            padding: "0 8px",
            border: "2.5px solid #000",
          }}>DAMN!</span>
          <span style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 4rem)",
            color: "#000",
            textTransform: "uppercase",
            fontStyle: "italic",
            lineHeight: 1,
          }}>AIBO CAN DO THIS?</span>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{
        maxWidth: 1100,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "2fr 3fr",
        gap: 40,
        alignItems: "start",
      }}>

        {/* LEFT — Preview card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{
            background: "#5B30F6",
            border: "2.5px solid #000",
            boxShadow: "10px 10px 0px #000",
            borderRadius: 20,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 420,
            position: "relative",
            padding: 24,
          }}
        >
          {/* Sunburst SVG behind character */}
          <svg style={{ position: "absolute", opacity: 0.3 }} width="300" height="300" viewBox="0 0 300 300">
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i / 16) * Math.PI * 2;
              return <line key={i} x1="150" y1="150" x2={150 + Math.cos(angle) * 150} y2={150 + Math.sin(angle) * 150} stroke="#fff" strokeWidth="1.5" />;
            })}
          </svg>

          <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800, fontSize: "3rem", color: "#fff", textAlign: "center", marginBottom: 8, zIndex: 1 }}>🐾</div>
          <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800, fontSize: "1.4rem", color: "#fff", textTransform: "uppercase", textAlign: "center", zIndex: 1 }}>YOUR AI PET</div>
          <div style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", textAlign: "center", marginTop: 8, zIndex: 1 }}>On Mantle blockchain</div>
          
          <a href="#pets" className="btn-secondary" style={{ marginTop: 24, zIndex: 1, fontSize: "0.85rem", padding: "10px 20px" }}>
            VIEW ALL FEATURES
          </a>
        </motion.div>

        {/* RIGHT — Feature list */}
        <div>
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="feature-row"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 12px",
                borderBottom: "1.5px solid rgba(0,0,0,0.15)",
                cursor: "pointer",
                borderRadius: 6,
                background: hovered === i ? "#5B30F6" : "transparent",
                transition: "background 0.2s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                <span style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
                  textTransform: "uppercase",
                  color: hovered === i ? "#fff" : "#000",
                  transition: "color 0.2s ease",
                  letterSpacing: "-0.01em",
                }}>
                  {f.name}
                </span>
                <span style={{ color: hovered === i ? "#FFE17C" : "#000", fontSize: "1.1rem", transition: "color 0.2s ease" }}>↗</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                {f.tags.map((tag, t) => (
                  <span key={t} style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "4px 10px",
                    border: `1.5px solid ${hovered === i ? "rgba(255,255,255,0.5)" : "#000"}`,
                    borderRadius: 999,
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    background: hovered === i ? "rgba(255,255,255,0.15)" : "#fff",
                    color: hovered === i ? "#fff" : "#000",
                    transition: "all 0.2s ease",
                    whiteSpace: "nowrap",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
