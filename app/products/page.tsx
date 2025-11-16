'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { Heart, Zap, BookOpen, CheckCircle2 } from 'lucide-react'

export default function ProductsPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const nutrients = [
    { name: 'Protein', value: '6g', description: 'Essential for muscle building and repair' },
    { name: 'Choline', value: '125mg', description: 'Supports brain health and memory' },
    { name: 'Selenium', value: '15µg', description: 'Powerful antioxidant and immune support' },
    { name: 'Vitamin D', value: '87 IU', description: 'Supports calcium absorption and bone health' },
    { name: 'Lutein', value: '147µg', description: 'Protects eye health and vision' },
    { name: 'Iron', value: '0.9mg', description: 'Essential for oxygen transport in blood' },
  ]

  const facts = [
    {
      title: 'Perfect Protein Source',
      description: 'Eggs contain all 9 essential amino acids, making them a complete protein source ideal for muscle development and recovery.'
    },
    {
      title: 'Brain Booster',
      description: 'Choline in eggs supports cognitive function, memory formation, and brain development in children and adults.'
    },
    {
      title: 'Eye Health Guardian',
      description: 'Lutein and zeaxanthin in eggs help protect against age-related macular degeneration and cataracts.'
    },
    {
      title: 'Weight Management Ally',
      description: 'Eggs increase satiety and promote fullness, making them excellent for weight management and controlled calorie intake.'
    },
    {
      title: 'Heart Health Support',
      description: 'Recent studies show that regular egg consumption is associated with improved cholesterol profiles and heart health.'
    },
    {
      title: 'Affordable Nutrition',
      description: 'Eggs provide exceptional nutritional value at an economical price, making premium nutrition accessible to everyone.'
    },
  ]

  const uses = [
    {
      category: 'Breakfast Staple',
      items: ['Scrambled eggs', 'Fried eggs', 'Boiled eggs', 'Egg omelets with vegetables']
    },
    {
      category: 'Baking & Pastry',
      items: ['Cakes and cookies', 'Breads and muffins', 'Custards and creams', 'Meringues']
    },
    {
      category: 'Food Industry',
      items: ['Mayonnaise production', 'Pasta manufacturing', 'Processed foods', 'Ice cream production']
    },
    {
      category: 'Culinary Creations',
      items: ['Sauces and dressings', 'Soups and broths', 'Noodle dishes', 'Desserts']
    },
  ]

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
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6">Our Premium Eggs</h1>
          <p className="text-xl sm:text-2xl text-black/80 leading-relaxed">
            100% fresh, high-quality eggs sourced from certified farms and exported worldwide with care and precision
          </p>
        </div>
      </section>

      {/* Product Overview */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-6">Our Premium Eggs</h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Lura Import Export Company provides Grade A premium fresh eggs sourced exclusively from certified, hygiene-conscious farms. Each egg is carefully selected to ensure maximum freshness, nutritional value, and quality.
              </p>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Our eggs meet international quality standards and are packed with proper ventilation to maintain freshness during long-distance shipping. We guarantee 100% fresh, clean, and nutrient-rich eggs delivered to your doorstep.
              </p>
              <div className="space-y-3 mt-8">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium">Grade A Quality Certified</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium">100% Fresh & Natural</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium">International Standards</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium">MOQ: 1000 Eggs</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border bg-background/50 p-8">
              <svg
                viewBox="0 0 300 400"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Egg Shell - Right Half */}
                <ellipse cx="150" cy="200" rx="80" ry="120" fill="#f5e6d3" stroke="#c9985c" strokeWidth="2" />
                
                {/* Egg White */}
                <ellipse cx="150" cy="210" rx="70" ry="100" fill="#fffbf0" stroke="none" />
                
                {/* Yolk */}
                <circle cx="130" cy="200" r="45" fill="#ffd580" stroke="#d4a574" strokeWidth="2" />
                
                {/* Yolk Highlight */}
                <circle cx="125" cy="185" r="12" fill="#ffeb99" opacity="0.8" />
                
                {/* Shell Details */}
                <path d="M 110 110 Q 115 120 110 135" stroke="#c9985c" strokeWidth="1.5" opacity="0.6" />
                <path d="M 190 115 Q 185 125 190 140" stroke="#c9985c" strokeWidth="1.5" opacity="0.6" />
                
                {/* Cut Line */}
                <line x1="150" y1="80" x2="150" y2="320" stroke="#d4a574" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Business Details Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-primary/2">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Business Details</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">Everything you need to know about ordering from us</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Minimum Order Quantity */}
            <div className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
              <CheckCircle2 className="w-5 h-5 text-secondary mb-3" />
              <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">Minimum Order</h3>
              <p className="text-2xl font-bold text-primary mb-2">1000 Eggs</p>
              <p className="text-sm text-foreground/70">Bulk quantities for wholesale buyers</p>
            </div>

            {/* Lead Time */}
            <div className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
              <CheckCircle2 className="w-5 h-5 text-secondary mb-3" />
              <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">Lead Time</h3>
              <p className="text-2xl font-bold text-primary mb-2">20-25 Days</p>
              <p className="text-sm text-foreground/70">Guaranteed delivery within timeframe</p>
            </div>

            {/* Payment Options */}
            <div className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
              <CheckCircle2 className="w-5 h-5 text-secondary mb-3" />
              <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">Payment Options</h3>
              <p className="text-2xl font-bold text-primary mb-2">3 Methods</p>
              <ul className="text-sm text-foreground/70 space-y-1">
                <li>• Advance Payment</li>
                <li>• Part Advance</li>
                <li>• Letter of Credit</li>
              </ul>
            </div>

            {/* Shipping */}
            <div className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
              <CheckCircle2 className="w-5 h-5 text-secondary mb-3" />
              <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">Shipping Support</h3>
              <p className="text-2xl font-bold text-primary mb-2">Full Service</p>
              <p className="text-sm text-foreground/70">Logistics & documentation handled</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nutritional Information */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-primary/2">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Nutritional Value Per Egg</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">Packed with essential nutrients for optimal health and wellness</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nutrients.map((nutrient, index) => (
              <div key={index} className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-5 h-5 text-secondary flex-shrink-0" />
                  <h3 className="font-bold text-primary">{nutrient.name}</h3>
                </div>
                <p className="text-2xl font-bold text-secondary mb-2">{nutrient.value}</p>
                <p className="text-sm text-foreground/70">{nutrient.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-lg bg-card border border-border">
            <p className="text-foreground/70 leading-relaxed">
              <strong className="text-primary">One large egg contains approximately 70 calories</strong> with minimal carbohydrates. Eggs are also rich in antioxidants like lutein and zeaxanthin, which are crucial for eye health and reducing the risk of chronic diseases.
            </p>
          </div>
        </div>
      </section>

      {/* Health Benefits & Interesting Facts */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Why Eggs are Essential</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">Fascinating facts about eggs and their importance for human health</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {facts.map((fact, index) => (
              <div key={index} className="p-6 rounded-lg border border-border hover:shadow-lg transition-all bg-background/50">
                <div className="flex items-start gap-3 mb-3">
                  <Heart className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <h3 className="text-lg font-bold text-primary">{fact.title}</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">{fact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uses and Applications */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-primary/2">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Versatile Uses</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">From breakfast tables to industrial applications</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {uses.map((use, index) => (
              <div key={index} className="p-6 rounded-lg bg-card border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-secondary" />
                  <h3 className="font-bold text-primary">{use.category}</h3>
                </div>
                <ul className="space-y-2">
                  {use.items.map((item, i) => (
                    <li key={i} className="text-sm text-foreground/70 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">Order Premium Eggs Today</h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Minimum order: 1000 eggs | Lead time: 20-25 days | Multiple payment options available
          </p>
          <a
            href="https://wa.me/8870594749"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-10 py-4 rounded-md font-bold text-lg hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Your Quote
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
