import { LandingHero } from "@/components/landing/hero";
import { LandingFeatures } from "@/components/landing/features";
import { LandingMarketplace } from "@/components/landing/marketplace-preview";
import { LandingCTA } from "@/components/landing/cta";
import { LandingNav } from "@/components/landing/nav";
import { LandingFooter } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <LandingNav />
      <LandingHero />
      <LandingFeatures />
      <LandingMarketplace />
      <LandingCTA />
      <LandingFooter />
    </main>
  );
}
