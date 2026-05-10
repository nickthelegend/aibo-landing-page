"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const roles = ["TRADERS", "COLLECTORS", "DEGENS", "BUILDERS"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="grid-bg" style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 24px 40px" }}>

      {/* Decorative shapes */}
      <div style={{ position: "absolute", top: 80, left: 60, opacity: 0.5 }}>
        <svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 0 L33 27 L60 30 L33 33 L30 60 L27 33 L0 30 L27 27 Z" fill="#888" /></svg>
      </div>
      <div style={{ position: "absolute", top: 120, right: 80 }}>
        <svg width="50" height="50" viewBox="0 0 100 100">
          <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" fill="#FF5C00" />
        </svg>
      </div>
      <div style={{ position: "absolute", bottom: 160, left: 100, display: "flex", gap: 4 }}>
        {["#1A9E3F","#1A9E3F","#1A9E3F"].map((c,i) => (
          <svg key={i} width="16" height="24" viewBox="0 0 16 24"><path d="M0 12 L8 0 L16 12 L8 24 Z" fill={c} /></svg>
        ))}
      </div>
      <div style={{ position: "absolute", right: 120, top: "50%", transform: "translateY(-50%)" }}>
        <svg width="32" height="32" viewBox="0 0 32 32"><polygon points="0,0 32,16 0,32 8,16" fill="#FFE17C" /></svg>
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", maxWidth: 900 }}
      >
        {/* Line 1 */}
        <div style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(3rem, 8vw, 7rem)",
          lineHeight: 1.05,
          textTransform: "uppercase",
          color: "#000",
          letterSpacing: "-0.02em",
        }}>
          MEET YOUR
        </div>

        {/* Line 2 */}
        <div style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(3rem, 8vw, 7rem)",
          lineHeight: 1.05,
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "0.2em",
        }}>
          <span style={{ background: "#FF6FD8", border: "2.5px solid #000", borderRadius: 8, padding: "0 12px", color: "#000", display: "inline-block" }}>AI</span>
          <span style={{ color: "#000" }}>COMPANION</span>
        </div>

        {/* Line 3 */}
        <div style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(3rem, 8vw, 7rem)",
          lineHeight: 1.05,
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "0.2em",
        }}>
          <span style={{ color: "#000" }}>ON</span>
          <span style={{ background: "#5B30F6", border: "2.5px solid #000", borderRadius: 8, padding: "0 16px", color: "#fff", display: "inline-block" }}>MANTLE</span>
        </div>

        {/* Cycling role */}
        <div style={{ height: "clamp(3rem, 8vw, 7rem)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginTop: 4 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={roles[roleIndex]}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.35 }}
              style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(3rem, 8vw, 7rem)",
                color: "#FF6FD8",
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                fontStyle: "italic",
              }}
            >
              {roles[roleIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, fontSize: "1.1rem", color: "#333", maxWidth: 480, textAlign: "center", marginTop: 8, marginBottom: 32, lineHeight: 1.6 }}
      >
        Raise, train, and battle your AI pet. Earn rewards on Mantle blockchain.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}
      >
        <a href="#waitlist" className="btn-primary" style={{ fontSize: "1rem", padding: "14px 32px" }}>
          JOIN WAITLIST
          <span style={{ background: "#000", color: "#FFE17C", borderRadius: 999, padding: "3px 10px", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.05em", marginLeft: 4 }}>
            FREE MINT
          </span>
        </a>
        <a href="#pets" className="btn-secondary" style={{ fontSize: "1rem", padding: "14px 32px" }}>
          VIEW PETS
        </a>
      </motion.div>
    </section>
  );
}
