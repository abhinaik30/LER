import { Header } from "@/components/sections/header"
import { HeroSection } from "@/components/sections/hero-section"
import { WhatIsLerSection } from "@/components/sections/what-is-ler-section"
import { ResourcesSection } from "@/components/sections/resources-section"
import { GettingStartedSection } from "@/components/sections/getting-started-section"
import { ImplementationSection } from "@/components/sections/implementation-section"
import { EcosystemPartnersSection } from "@/components/sections/ecosystem-partners-section"
import { Footer } from "@/components/sections/footer"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HeroSection />
      <WhatIsLerSection />
      <ResourcesSection />
      <GettingStartedSection />
      <ImplementationSection />
      <EcosystemPartnersSection />
      <Footer />
    </div>
  )
}
