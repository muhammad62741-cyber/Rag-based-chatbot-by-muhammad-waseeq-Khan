import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { ArchitectureSection } from "@/components/architecture-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { AboutSection } from "@/components/about-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ArchitectureSection />
      <TechStackSection />
      <AboutSection />
    </main>
  )
}
