import { Navbar } from "@/components/nav/Navbar";
import { SideNav } from "@/components/nav/SideNav";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { PlatformOverview } from "@/components/sections/PlatformOverview";
import { ProductVisual } from "@/components/sections/ProductVisual";
import { Features } from "@/components/sections/Features";
import { Architecture } from "@/components/sections/Architecture";
import { SocialProof } from "@/components/sections/SocialProof";
import { Metrics } from "@/components/sections/Metrics";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <SideNav />
      <main id="main-content" style={{ position: "relative" }}>
        <Hero />
        <LogoMarquee />
        <PlatformOverview />
        <ProductVisual />
        <Features />
        <Architecture />
        <SocialProof />
        <Metrics />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
