"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HowItWorks() {
  return (
    <section className="grid-bg" style={{ background: "#ffffff", padding: "80px 32px", position: "relative", overflow: "hidden" }}>
      
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 64, position: "relative" }}>
        <h2 style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          lineHeight: 1,
          color: "#000",
          margin: 0,
        }}>
          HOW DO YOU <br />
          <span style={{ color: "#FF5C00", fontStyle: "italic" }}>START?</span>
        </h2>
        <div style={{ marginTop: 16 }}>
          <span style={{
            background: "#FFE17C",
            border: "2.5px solid #000",
            boxShadow: "4px 4px 0px #000",
            borderRadius: 999,
            padding: "8px 24px",
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            display: "inline-block",
            transform: "rotate(2deg)",
          }}>
            Well, glad you asked!
          </span>
        </div>
      </div>

      {/* Two Large Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: 32,
        maxWidth: 1100,
        margin: "0 auto",
      }}>
        
        {/* CARD 1 — NEW PET OWNER */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
          style={{
            background: "#FF5C00",
            border: "2.5px solid #000",
            boxShadow: "10px 10px 0px #000",
            borderRadius: 24,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            minHeight: 520,
          }}
        >
          <div style={{
            height: "45%",
            background: "#FF7D33",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
            borderBottom: "2.5px solid #000",
          }}>
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image src="/aibo.png" alt="New Pet Owner" fill style={{ objectFit: "contain" }} />
            </div>
            <div style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "#1A9E3F",
              color: "#fff",
              borderRadius: "50%",
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2.5px solid #000",
              boxShadow: "4px 4px 0px #000",
              transform: "rotate(12deg)",
            }}>
              <svg width="32" height="32" viewBox="0 0 60 60"><path d="M30 0 L33 27 L60 30 L33 33 L30 60 L27 33 L0 30 L27 27 Z" fill="currentColor" /></svg>
            </div>
          </div>
          <div style={{ padding: 40, flex: 1, display: "flex", flexDirection: "column" }}>
            <h3 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#fff",
              textTransform: "uppercase",
              lineHeight: 0.9,
              marginBottom: 16,
            }}>
              NEW PET <br /> OWNER
            </h3>
            <p style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
              fontSize: "1rem",
              lineHeight: 1.6,
              marginBottom: 32,
            }}>
              Get your first AI pet for free. Train it, name it, watch it grow. No crypto experience needed — we handle the chain, you get the fun.
            </p>
            <div style={{ marginTop: "auto" }}>
              <button className="btn-secondary" style={{ width: "100%", justifyContent: "center", fontSize: "1rem", padding: "16px 0" }}>
                MINT FOR FREE
                <span className="tag-pill" style={{ background: "#FFE17C", marginLeft: 8, fontSize: "0.6rem" }}>NO GAS FEES</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* CARD 2 — DEFI DEGEN */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
          style={{
            background: "#1A9E3F",
            border: "2.5px solid #000",
            boxShadow: "10px 10px 0px #000",
            borderRadius: 24,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            minHeight: 520,
          }}
        >
          <div style={{
            height: "45%",
            background: "#26BC51",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
            borderBottom: "2.5px solid #000",
          }}>
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image src="/aibo.png" alt="DeFi Degen" fill style={{ objectFit: "contain", filter: "contrast(1.2) grayscale(0.5)" }} />
            </div>
            <div style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "#FF5C00",
              color: "#fff",
              borderRadius: "50%",
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2.5px solid #000",
              boxShadow: "4px 4px 0px #000",
              transform: "rotate(-12deg)",
            }}>
              <svg width="32" height="32" viewBox="0 0 100 100"><polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" fill="currentColor" /></svg>
            </div>
          </div>
          <div style={{ padding: 40, flex: 1, display: "flex", flexDirection: "column" }}>
            <h3 style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#fff",
              textTransform: "uppercase",
              lineHeight: 0.9,
              marginBottom: 16,
            }}>
              DEFI <br /> DEGEN
            </h3>
            <p style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
              fontSize: "1rem",
              lineHeight: 1.6,
              marginBottom: 32,
            }}>
              Stake your pets, enter yield battles, bridge cross-chain. AIBO is the DeFi primitive that actually has a personality.
            </p>
            <div style={{ marginTop: "auto" }}>
              <button className="btn-secondary" style={{ width: "100%", justifyContent: "center", fontSize: "1rem", padding: "16px 0" }}>
                EXPLORE YIELD
                <span className="tag-pill" style={{ background: "#FFE17C", marginLeft: 8, fontSize: "0.6rem" }}>ON MANTLE</span>
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
