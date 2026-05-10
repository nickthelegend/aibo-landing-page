"use client";
import { motion } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  { quote: "My AIBO pet actually helped me understand DeFi. I went from zero to staking in one week.", handle: "@cryptokid.eth", badge: "🐾 PET OWNER" },
  { quote: "The voice battles are insane. My Spark beat three other pets in a row. Pure serotonin.", handle: "@degen_moon", badge: "🔥 BATTLE CHAMP" },
  { quote: "Minted Luna as a joke and now she's worth 10x. Genuinely didn't expect this to slap.", handle: "@nft_collector", badge: "🌙 RARE HOLDER" },
  { quote: "AIBO is what happens when DeFi and Tamagotchi have a baby. I'm obsessed.", handle: "@web3builder", badge: "⚡ BUILDER" },
  { quote: "My kids learned blockchain through their AIBO pets. Best onboarding tool ever made.", handle: "@onchain_dad", badge: "🏆 COMMUNITY" },
];

const stats = [
  { number: "12,847+", label: "PETS MINTED" },
  { number: "3,291+", label: "ACTIVE TRAINERS" },
  { number: "847 MNT", label: "REWARDS PAID OUT" },
];

export default function Community() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section style={{ background: "#5B30F6", padding: "80px 0 0", position: "relative", overflow: "hidden" }}>
      {/* Diagonal bg */}
      <div className="diagonal-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48, position: "relative", zIndex: 1 }}>
        <span style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          color: "#FFE17C",
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
        }}>
          KISSIES FROM{" "}
        </span>
        <span style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          color: "#fff",
          fontStyle: "italic",
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
        }}>
          OUR COMMUNITY
        </span>
      </div>

      {/* Testimonial scroll */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <div ref={scrollRef} style={{ display: "flex", overflowX: "auto", gap: 20, padding: "0 32px 32px", scrollbarWidth: "thin", cursor: "grab" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              flexShrink: 0,
              width: 340,
              background: "#F5F0E8",
              border: "2.5px solid #000",
              boxShadow: "6px 6px 0px #000",
              borderRadius: 16,
              padding: 28,
              transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)`,
            }}>
              <p style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, fontSize: "0.95rem", color: "#000", lineHeight: 1.65, marginBottom: 20 }}>
                "{t.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#5B30F6" }}>{t.handle}</span>
                <span style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.65rem",
                  textTransform: "uppercase",
                  border: "1.5px solid #000",
                  borderRadius: 999,
                  padding: "3px 10px",
                  background: "#FFE17C",
                  whiteSpace: "nowrap",
                }}>{t.badge}</span>
              </div>
            </div>
          ))}
        </div>
        {/* Scroll hint */}
        <div style={{ textAlign: "right", paddingRight: 32, color: "#fff", fontFamily: "'Satoshi', sans-serif", fontWeight: 700, fontSize: "0.85rem", marginBottom: 16 }}>
          SCROLL →
        </div>
      </div>

      {/* Stats — 3 column grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 0,
        borderTop: "2.5px solid #000",
        position: "relative",
        zIndex: 1,
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            background: "#5B30F6",
            borderRight: i < 2 ? "2.5px solid #000" : "none",
            padding: "32px 24px",
            textAlign: "center",
            borderTop: "2.5px solid #000",
          }}>
            <div style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#FFE17C",
              letterSpacing: "-0.02em",
            }}>{s.number}</div>
            <div style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginTop: 4,
            }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
