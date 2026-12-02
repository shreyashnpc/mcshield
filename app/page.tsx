'use client'

import Navbar from '@/components/Navbar'
import { HeroSection } from '@/components/ui/3d-hero-section-boxes'
import Features from '@/components/Features'
import GlobalEdgeSimulator from '@/components/GlobalEdgeSimulator'
import DDoSProtectionDashboard from '@/components/DDoSProtectionDashboard'
import MitigationWorks from '@/components/MitigationWorks'
import AnalyticsPreview from '@/components/AnalyticsPreview'
import SetupSteps from '@/components/SetupSteps'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-charcoal">
      <Navbar />
      <HeroSection />
      <Features />
      <GlobalEdgeSimulator />
      <DDoSProtectionDashboard />
      <MitigationWorks />
      <AnalyticsPreview />
      <SetupSteps />
      <Pricing />
      <Footer />
    </main>
  )
}
