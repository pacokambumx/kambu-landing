import { Header } from "@/components/landing/header"
import { HeroSection } from "@/components/landing/hero-section"
import { ProblemSection } from "@/components/landing/problem-section"
import { AgitationSection } from "@/components/landing/agitation-section"
import { MentalBreakSection } from "@/components/landing/mental-break-section"
import { BenefitsSection } from "@/components/landing/benefits-section"
import { DifferentiationSection } from "@/components/landing/differentiation-section"
import { SolutionSection } from "@/components/landing/solution-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { SelfDiagnosisSection } from "@/components/landing/self-diagnosis-section"
import { OfferSection } from "@/components/landing/offer-section"
import { FAQSection } from "@/components/landing/faq-section"
import { FinalCTASection } from "@/components/landing/final-cta-section"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Add padding top for fixed header */}
      <div className="pt-16">
        <HeroSection />
        <ProblemSection />
        <AgitationSection />
        <MentalBreakSection />
        <BenefitsSection />
        <DifferentiationSection />
        <SolutionSection />
        <HowItWorksSection />
        <SelfDiagnosisSection />
        <OfferSection />
        <FAQSection />
        <FinalCTASection />
        <Footer />
      </div>
    </main>
  )
}
