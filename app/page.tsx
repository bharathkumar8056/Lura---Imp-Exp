'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header'
import Hero from '@/components/hero'
import HomeFeatures from '@/components/home-features'
import HomeBusinessDetails from '@/components/home-business-details'
import BulkEggsSection from '@/components/bulk-eggs-section'
import CTA from '@/components/cta'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header isScrolled={isScrolled} />
      <Hero />
      <HomeFeatures />
      <HomeBusinessDetails />
      <BulkEggsSection />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
