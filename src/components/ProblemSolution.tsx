"use client";
import { motion } from "framer-motion";

const steps = [
  { label: "CONNECT WALLET", done: true },
  { label: "MINT YOUR PET", done: true },
  { label: "TRAIN & BATTLE", done: true },
  { label: "EARN REWARDS", done: true },
  { label: "YOU PROFIT...", done: false },
];

export default function ProblemSolution() {
  return (
    <section className="grid-bg-colored" style={{ background: "#FF6FD8", padding: "80px 32px", position: "relative", overflow: "hidden" }}>
      
      {/* Section heading */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          textTransform: "uppercase",
          textDecoration: "line-through",
          color: "#000",
          letterSpacing: "-0.02em",
        }}>THE OLD WAY</div>
        <div style={{ fontSize: "1.5rem", marginTop: 8 }}>↓</div>
      </div>

      {/* Two-column grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 32,
        maxWidth: 1100,
        margin: "0 auto",
        alignItems: "start",
      }}>
        
        {/* LEFT — Checklist card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            background: "#ffffff",
            border: "2.5px solid #000",
            boxShadow: "10px 10px 0px #000",
            borderRadius: 20,
            padding: 32,
            position: "relative",
          }}
        >
          {/* Badge */}
          <div style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%) rotate(-3deg)",
            background: "#5B30F6",
            color: "#fff",
            border: "2px solid #000",
            borderRadius: 999,
            padding: "6px 20px",
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.85rem",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}>
            4 STEPS · ZERO STRESS
          </div>

          {/* Steps */}
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: step.done ? "#5B30F6" : "transparent",
                  border: "2.5px solid #000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                }}>
                  {step.done ? "✓" : ""}
                </div>
                <div style={{
                  flex: 1,
                  border: "2px solid #000",
                  borderRadius: 10,
                  padding: "12px 16px",
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  background: step.done ? "#ffffff" : "rgba(255,255,255,0.5)",
                  fontStyle: step.done ? "normal" : "italic",
                  color: step.done ? "#000" : "#5B30F6",
                }}>
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Purple info card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            background: "#5B30F6",
            border: "2.5px solid #000",
            boxShadow: "10px 10px 0px #FFE17C",
            borderRadius: 20,
            padding: 40,
          }}
        >
          <div style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            textTransform: "uppercase",
            color: "#ffffff",
            lineHeight: 1.1,
            marginBottom: 16,
          }}>
            OLD WAY IS
            <br />
            <span style={{ color: "#FFE17C", fontStyle: "italic" }}>DEAD & BURIED</span>
          </div>
          <p style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, color: "#fff", fontSize: "1rem", lineHeight: 1.7, marginBottom: 16 }}>
            Old NFT pets were static jpegs with no personality, no utility, and zero rewards. They were abandoned projects in your wallet.
          </p>
          <p style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, color: "#fff", fontSize: "1rem", lineHeight: 1.7 }}>
            AIBO changes everything with on-chain AI. Your pet lives, breathes, and works for you 24/7 on Mantle.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
