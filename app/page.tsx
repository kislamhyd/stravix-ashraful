import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { StatsSection } from "@/components/sections/stats"
import { ResultsSection } from "@/components/sections/results"
import { EarningsSection } from "@/components/sections/earnings"
import { LegalSection } from "@/components/sections/legal"
import { AboutSection } from "@/components/sections/about"
import { EventsSection } from "@/components/sections/events"
import { CommunitySection } from "@/components/sections/community"
import { FAQSection } from "@/components/sections/faq"
import { ContactSection } from "@/components/sections/contact"
import { CTABanner } from "@/components/sections/cta-banner"
import { Footer } from "@/components/footer"
import { FloatingButtons } from "@/components/floating-buttons"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <EarningsSection />
      <EventsSection />
      <AboutSection />
      <ResultsSection />
      <FAQSection />
      <LegalSection />
      <CommunitySection />
      <ContactSection />
      <CTABanner />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
