"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const footerLinks = [
  { heading: "PAGES", links: ["Home", "Pets", "Features", "Roadmap"] },
  { heading: "GOOD LINKS", links: ["Join Waitlist", "Mint a Pet", "View Battles", "Open Petshop"] },
  { heading: "SOCIAL STUFF", links: ["Twitter/X", "Discord", "Telegram", "Instagram"] },
  { heading: "LEGAL-SHMEGAL", links: ["Privacy Policy", "Terms of Service"] },
];

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="waitlist" style={{ position: "relative" }}>

      {/* TOP — Green zone */}
      <div className="grid-bg-colored" style={{ background: "#1A9E3F", padding: "100px 32px 120px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            color: "#000",
          }}
        >
          {/* Line 1 */}
          <div>WE&apos;VE GOT</div>
          {/* Line 2 — with AIBO character inline */}
          <div style={{ display: "flex", alignItems: "center", justifyItems: "center", gap: "0.15em", flexWrap: "wrap", justifyContent: "center" }}>
            <span>YOUR</span>
            <span style={{ display: "inline-flex", alignItems: "center", position: "relative", width: "1em", height: "1em" }}>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                style={{ position: "absolute", bottom: 0, left: 0, width: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center" }}
              >
                <span style={{ fontSize: "0.7em" }}>🐾</span>
              </motion.div>
            </span>
            <span>ACK</span>
          </div>
        </motion.div>
      </div>

      {/* SVG Wave divider */}
      <div style={{ position: "relative", marginTop: -2, lineHeight: 0, zIndex: 2 }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: 80, display: "block" }} xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 Q360,80 720,40 Q1080,0 1440,60 L1440,0 Z" fill="#1A9E3F" />
          <path d="M0,80 Q360,20 720,50 Q1080,80 1440,30 L1440,80 Z" fill="#FFE17C" />
        </svg>
      </div>

      {/* BOTTOM — Yellow zone */}
      <div style={{ background: "#FFE17C", padding: "60px 32px 40px" }}>

        {/* Email form */}
        <div style={{ maxWidth: 480, margin: "0 auto 64px", textAlign: "center" }}>
          {submitted ? (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 800, fontSize: "2rem", textTransform: "uppercase" }}>
              YOU&apos;RE ON THE LIST! 🎉
            </motion.div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  maxWidth: 400,
                  padding: "14px 20px",
                  border: "2.5px solid #000",
                  boxShadow: "4px 4px 0px #000",
                  borderRadius: 10,
                  fontFamily: "'Satoshi', sans-serif",
                  fontWeight: 500,
                  fontSize: "1rem",
                  background: "#fff",
                  outline: "none",
                }}
              />
              <button
                onClick={() => email && setSubmitted(true)}
                style={{
                  background: "#000",
                  color: "#FFE17C",
                  border: "2.5px solid #000",
                  boxShadow: "4px 4px 0px rgba(0,0,0,0.4)",
                  borderRadius: 999,
                  padding: "14px 36px",
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  cursor: "pointer",
                  transition: "transform 0.15s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
              >
                JOIN THE WAITLIST
              </button>
              <p style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, fontSize: "0.85rem", color: "#333", margin: 0 }}>
                🔒 No spam. Just pet drops and battle alerts.
              </p>
            </div>
          )}
        </div>

        {/* Footer links — 4 column grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 32,
          maxWidth: 900,
          margin: "0 auto 40px",
        }}>
          {footerLinks.map((col, i) => (
            <div key={i}>
              <div style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 16,
                color: "#000",
              }}>{col.heading}</div>
              {col.links.map((link, j) => (
                <a key={j} href="#" style={{
                  display: "block",
                  fontFamily: "'Satoshi', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  color: "#000",
                  textDecoration: "none",
                  marginBottom: 8,
                  lineHeight: 1.4,
                }}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Footer bottom */}
        <div style={{
          borderTop: "2px solid rgba(0,0,0,0.2)",
          paddingTop: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
          maxWidth: 900,
          margin: "0 auto",
        }}>
          <span style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 500, fontSize: "0.85rem", color: "#333" }}>
            © 2025 AIBO Network. Built on Mantle.
          </span>
          <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            MADE WITH ❤️ ON-CHAIN
          </span>
        </div>
      </div>
    </section>
  );
}
