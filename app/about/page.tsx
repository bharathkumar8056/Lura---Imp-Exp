'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { CheckCircle2, MapPin, Mail, Phone, Zap } from 'lucide-react'
import { MessageCircle } from 'lucide-react'

export default function AboutPage() {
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
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(201, 152, 92, 0.1) 0%, transparent 50%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6">About Lura</h1>
          <p className="text-xl sm:text-2xl text-black/80 leading-relaxed">
            Premium egg exporter serving global markets with quality, reliability, and professional excellence
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-6">Our Company</h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Lura Import Export Company is a leading premium egg exporter based in Kalakad, Tamil Nadu, India. We specialize in sourcing, processing, and exporting the highest quality fresh eggs to importers and wholesalers across the globe.
              </p>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                With years of experience in the agriculture and export sector, we have built a reputation for consistency, quality, and professional service. Our partnerships with certified farms ensure that every egg meets international standards.
              </p>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                We believe in sustainable practices, fair trade, and building long-term relationships with our clients worldwide.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden border border-border bg-background/50 p-8">
              <svg
                viewBox="0 0 250 300"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse cx="125" cy="150" rx="60" ry="90" fill="#f5e6d3" stroke="#c9985c" strokeWidth="2" />
                <ellipse cx="125" cy="160" rx="50" ry="75" fill="#fffbf0" />
                <circle cx="125" cy="150" r="35" fill="#ffd580" stroke="#d4a574" strokeWidth="2" />
                <circle cx="118" cy="138" r="10" fill="#ffeb99" opacity="0.8" />
                <path d="M 90 80 Q 95 90 90 105" stroke="#c9985c" strokeWidth="1.5" opacity="0.6" />
                <path d="M 160 85 Q 155 95 160 110" stroke="#c9985c" strokeWidth="1.5" opacity="0.6" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Business Details Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-primary/2">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-12 text-center">Business Operations</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* MOQ & Lead Time */}
            <div className="p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-secondary" />
                <h3 className="text-2xl font-bold text-primary">Order Details</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">Minimum Order Quantity</p>
                  <p className="text-3xl font-bold text-primary">1000 Eggs</p>
                  <p className="text-foreground/70 mt-2">Bulk quantities available for wholesale buyers and importers</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">Lead Time</p>
                  <p className="text-3xl font-bold text-primary">20-25 Days</p>
                  <p className="text-foreground/70 mt-2">Guaranteed delivery within specified timeframe with full tracking</p>
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-secondary" />
                <h3 className="text-2xl font-bold text-primary">Payment Options</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 pb-3 border-b border-border">
                  <span className="inline-block w-2 h-2 bg-secondary rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-primary">Advance Payment</p>
                    <p className="text-sm text-foreground/70">Full payment before shipment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b border-border">
                  <span className="inline-block w-2 h-2 bg-secondary rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-primary">Part Advance</p>
                    <p className="text-sm text-foreground/70">50% advance, balance on delivery</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-secondary rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-primary">Letter of Credit (LC)</p>
                    <p className="text-sm text-foreground/70">For established business partners</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping & Logistics */}
          <div className="p-8 rounded-lg bg-card border border-border">
            <h3 className="text-2xl font-bold text-primary mb-4">Shipping & Logistics</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="font-semibold text-secondary mb-2">Packaging</p>
                <p className="text-foreground/70">Professional packaging ensuring maximum protection and freshness during transit</p>
              </div>
              <div>
                <p className="font-semibold text-secondary mb-2">Documentation</p>
                <p className="text-foreground/70">Complete export documentation, invoices, and certificates of origin included</p>
              </div>
              <div>
                <p className="font-semibold text-secondary mb-2">Tracking</p>
                <p className="text-foreground/70">Full shipment tracking and real-time updates throughout delivery process</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-12 text-center">Get In Touch</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-lg bg-background/50 border border-border">
              <Mail className="w-8 h-8 text-secondary mb-4" />
              <p className="font-semibold text-primary mb-2">Email</p>
              <a href="mailto:luraimportexportcompany@gmail.com" className="text-secondary hover:text-accent transition-colors text-sm">
                luraimportexportcompany@gmail.com
              </a>
            </div>
            <div className="p-6 rounded-lg bg-background/50 border border-border">
              <Phone className="w-8 h-8 text-secondary mb-4" />
              <p className="font-semibold text-primary mb-2">Mobile</p>
              <a href="tel:+919952891947" className="text-secondary hover:text-accent transition-colors text-sm">
                +91 9952891947
              </a>
            </div>
            <div className="p-6 rounded-lg bg-background/50 border border-border">
              <MessageCircle className="w-8 h-8 text-secondary mb-4" />
              <p className="font-semibold text-primary mb-2">WhatsApp</p>
              <a href="https://wa.me/8870594749" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors text-sm">
                +91 8870594749
              </a>
            </div>
            <div className="p-6 rounded-lg bg-background/50 border border-border">
              <MapPin className="w-8 h-8 text-secondary mb-4" />
              <p className="font-semibold text-primary mb-2">Address</p>
              <p className="text-foreground/70 text-sm">11 Main Road North, Salaiputhur, Kalakad 627107</p>
            </div>
          </div>

          <div className="text-center">
            <a href="https://wa.me/8870594749" target="_blank" rel="noopener noreferrer" className="premium-button inline-block">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Legal Sections */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-primary/2">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-8" id="privacy">Privacy Policy</h2>
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">1. Information Collection</h3>
                <p>We collect personal information you provide directly, such as your name, email, phone number, and business details when you contact us or request quotes.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">2. Information Use</h3>
                <p>Your information is used solely to process your inquiries, provide quotes, arrange shipments, and communicate about our services. We never share your information with third parties without consent.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">3. Data Security</h3>
                <p>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">4. Cookies</h3>
                <p>Our website may use cookies to enhance your browsing experience. You can disable cookies in your browser settings if you prefer.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">5. Policy Updates</h3>
                <p>We reserve the right to update this privacy policy at any time. Changes will be posted on this page with an updated effective date.</p>
              </div>
            </div>
          </div>

          <div className="border-t-2 border-border pt-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-8" id="terms">Terms of Service</h2>
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">1. Agreement Acceptance</h3>
                <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">2. Product Information</h3>
                <p>All product specifications, images, and descriptions on this website are for informational purposes. While we strive for accuracy, we do not guarantee the completeness or accuracy of any information.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">3. Order and Payment Terms</h3>
                <p>All orders are subject to acceptance and confirmation. Orders must meet our minimum order quantity of 1000 eggs. Payment terms are as agreed upon between the buyer and Lura Import Export Company.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">4. Shipping and Delivery</h3>
                <p>Lead time for delivery is 20-25 days from the date of order confirmation and payment. Delivery dates are estimates and not guarantees. We are not responsible for delays caused by customs, weather, or other force majeure events.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">5. Quality Guarantee</h3>
                <p>All eggs are sourced from certified farms and meet international quality standards. In case of quality issues upon delivery, please contact us within 48 hours with photographic evidence.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">6. Limitation of Liability</h3>
                <p>Lura Import Export Company shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or our products.</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-3">7. Governing Law</h3>
                <p>These terms and conditions are governed by the laws of India and the jurisdiction of courts in Tamil Nadu.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
