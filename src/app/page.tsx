import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProblemSolution from "@/components/ProblemSolution";
import FeatureGrid from "@/components/FeatureGrid";
import HowItWorks from "@/components/HowItWorks";
import PetGallery from "@/components/PetGallery";
import Roadmap from "@/components/Roadmap";
import Community from "@/components/Community";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  const aiboMarqueeItems = [
    "PET THAT FARMS YIELD WHILE YOU SLEEP",
    "AI BATTLE ROYALE ON-CHAIN", 
    "NFT PET THAT ACTUALLY MISSES YOU",
    "DEFI COMPANION THAT CRIES WHEN YOUR PORTFOLIO DUMPS",
    "PROOF-OF-CUTENESS CONSENSUS",
    "VOICE AI NARRATED BATTLES",
    "PETS THAT EARN YOU MNT",
  ];

  const petMarqueeItems = [
    "SPARK THE FIRE-TYPE",
    "LUNA THE MOON SPIRIT",
    "BYTE THE CYBER BEAST",
    "NOVA THE STAR CHILD",
    "GLITCH THE HACKER PET",
    "PIXEL THE RETRO RANGER",
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section id="hero">
        <Hero />
      </section>

      <Marquee 
        items={aiboMarqueeItems} 
        bgColor="#5B30F6" 
        textColor="#FFFFFF" 
        direction="left" 
      />

      <section id="how-it-works">
        <ProblemSolution />
      </section>

      <section id="features">
        <FeatureGrid />
      </section>

      <Marquee 
        items={petMarqueeItems} 
        bgColor="#FFE17C" 
        textColor="#000000" 
        direction="right" 
      />

      <section id="start">
        <HowItWorks />
      </section>

      <section id="pets">
        <PetGallery />
      </section>

      <section id="roadmap">
        <Roadmap />
      </section>

      <section id="community">
        <Community />
      </section>

      <FinalCTA />
    </main>
  );
}
