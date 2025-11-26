import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { StudentResultsSection } from "@/components/student-results-section"
import { InsideAcademySection } from "@/components/inside-academy-section"
import { TradingToolsSection } from "@/components/trading-tools-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <TestimonialsSection />
      <WhyChooseSection />
      <StudentResultsSection />
      <InsideAcademySection />
      <TradingToolsSection />
      <Footer />
    </main>
  )
}
