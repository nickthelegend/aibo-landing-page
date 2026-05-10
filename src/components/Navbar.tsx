"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "#ffffff",
        borderBottom: "2.5px solid #000",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 32px",
        fontFamily: "'Cabinet Grotesk', sans-serif",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: "1.2rem", textTransform: "uppercase" }}>
          <span style={{ fontSize: "1.4rem" }}>🐾</span>
          AIBO
        </div>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="hidden md:flex">
          {["Features", "Pets", "How It Works", "Roadmap"].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, "-")}`} style={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              textDecoration: "none",
              color: "#000",
            }}>{link}</a>
          ))}
          <a href="#features" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#000", fontFamily: "'Satoshi', sans-serif" }}>
            JOIN AS PET OWNER
            <span style={{ background: "#FF6FD8", color: "#fff", borderRadius: 999, padding: "2px 8px", fontSize: "0.65rem", fontWeight: 700, border: "1.5px solid #000" }}>NEW</span>
          </a>
        </div>

        {/* CTA + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="#waitlist" className="btn-primary" style={{ padding: "8px 20px", fontSize: "0.85rem" }}>
            JOIN WAITLIST
          </a>
          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }} className="md:hidden">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Spacer so content doesn't hide behind fixed navbar */}
      <div style={{ height: 65 }} />

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: "fixed", top: 65, left: 0, right: 0, zIndex: 99,
          background: "#fff", borderBottom: "2.5px solid #000",
          padding: "20px 32px", display: "flex", flexDirection: "column", gap: 16
        }}>
          {["Features", "Pets", "How It Works", "Roadmap"].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, "-")}`} onClick={() => setOpen(false)} style={{
              fontWeight: 700, fontSize: "1rem", textTransform: "uppercase", textDecoration: "none", color: "#000", fontFamily: "'Cabinet Grotesk', sans-serif"
            }}>{link}</a>
          ))}
        </div>
      )}
    </>
  );
}
