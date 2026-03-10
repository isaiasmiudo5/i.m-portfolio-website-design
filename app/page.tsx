import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero"
import { AboutPreviewSection } from "@/components/sections/about-preview"
import { ServicesPreviewSection } from "@/components/sections/services-preview"
import { PortfolioPreviewSection } from "@/components/sections/portfolio-preview"
import { DifferentialsSection } from "@/components/sections/differentials"
import { ContactCtaSection } from "@/components/sections/contact-cta"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutPreviewSection />
      <ServicesPreviewSection />
      <PortfolioPreviewSection />
      <DifferentialsSection />
      <ContactCtaSection />
      <Footer />
    </main>
  )
}
