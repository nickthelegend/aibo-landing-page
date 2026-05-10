import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProblemSolution } from "@/components/ProblemSolution";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { PetGallery } from "@/components/PetGallery";
import { Roadmap } from "@/components/Roadmap";
import { Community } from "@/components/Community";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <FeatureGrid />
      <HowItWorks />
      <PetGallery />
      <Roadmap />
      <Community />
      <FinalCTA />
      <Footer />
    </main>
  );
}
