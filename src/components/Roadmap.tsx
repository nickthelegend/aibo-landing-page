"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const phases = [
  {
    title: "PHASE 1 — PET GENESIS",
    status: "LIVE",
    statusColor: "#1A9E3F",
    details: "AI pets are live on Mantle testnet. Mint your first companion. Basic training mechanics deployed. 847 early adopters already have pets."
  },
  {
    title: "PHASE 2 — BATTLE ARENAS",
    status: "IN PROGRESS",
    statusColor: "#FFE17C",
    details: "On-chain PvP battle system. Voice AI integration for battle narration. Tournament brackets with MNT prize pools. ETA: Q2 2025."
  },
  {
    title: "PHASE 3 — DEFI INTEGRATION",
    status: "COMING SOON",
    statusColor: "#FFFFFF",
    details: "Pet staking vaults. Yield farming via pet activities. Cross-chain bridge to Ethereum. NFT collateral for micro-loans. ETA: Q3 2025."
  },
  {
    title: "PHASE 4 — ECOSYSTEM",
    status: "COMING SOON",
    statusColor: "#FFFFFF",
    details: "AIBO governance token launch. Pet breeding mechanics. Marketplace for rare pets. SDK for third-party pet integration. ETA: Q4 2025."
  }
];

export default function Roadmap() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="roadmap" className="grid-bg" style={{ background: "#ffffff", padding: "100px 32px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64 }}>
          <h2 style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(3rem, 8vw, 6rem)",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            margin: 0,
            lineHeight: 0.9,
          }}>ROADMAP</h2>
          <div style={{ fontSize: "3rem" }}>👀</div>
        </div>

        {/* Accordion */}
        <div style={{ borderTop: "2px solid rgba(0,0,0,0.15)" }}>
          {phases.map((phase, i) => (
            <div key={i} style={{ borderBottom: "2px solid rgba(0,0,0,0.15)" }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                style={{
                  width: "100%",
                  padding: "32px 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <h3 style={{
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                    textTransform: "uppercase",
                    margin: 0,
                  }}>{phase.title}</h3>
                  <span style={{
                    background: phase.statusColor,
                    border: "1.5px solid #000",
                    borderRadius: 999,
                    padding: "2px 12px",
                    fontSize: "0.65rem",
                    fontWeight: 800,
                    color: phase.statusColor === "#FFFFFF" ? "#000" : "#000",
                    display: "none",
                  }} className="md:inline-block">{phase.status}</span>
                </div>
                <div style={{ color: "#000" }}>
                  {openIndex === i ? <Minus size={32} /> : <Plus size={32} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      paddingBottom: 32,
                      fontFamily: "'Satoshi', sans-serif",
                      fontWeight: 500,
                      fontSize: "1.1rem",
                      lineHeight: 1.6,
                      color: "#333",
                      maxWidth: 700,
                    }}>
                      {phase.details}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Decorative cursor */}
        <div style={{ marginTop: 48, display: "flex" }}>
           <svg width="40" height="40" viewBox="0 0 32 32"><polygon points="0,0 32,16 0,32 8,16" fill="#FFE17C" stroke="#000" strokeWidth="2" /></svg>
        </div>
      </div>
    </section>
  );
}
