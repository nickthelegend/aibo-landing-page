"use client";

interface MarqueeProps {
  items: string[];
  bgColor: string;
  textColor: string;
  direction?: "left" | "right";
  speed?: number;
  separator?: string;
}

export default function Marquee({ items, bgColor, textColor, direction = "left", speed = 30, separator = "◆" }: MarqueeProps) {
  const content = items.map((item, i) => (
    <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "1rem" }}>
      <span>{item}</span>
      <span style={{ opacity: 0.6 }}>{separator}</span>
    </span>
  ));

  return (
    <div style={{
      background: bgColor,
      borderTop: "2.5px solid #000",
      borderBottom: "2.5px solid #000",
      overflow: "hidden",
      width: "100%",
      padding: "14px 0",
      position: "relative",
      zIndex: 10,
    }}>
      <div style={{
        display: "flex",
        width: "max-content",
        animation: `${direction === "left" ? "marquee-left" : "marquee-right"} ${speed}s linear infinite`,
      }}>
        {/* Render twice for seamless loop */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", paddingRight: "1rem" }}>
          {content}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", paddingRight: "1rem" }}>
          {content}
        </div>
      </div>
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
