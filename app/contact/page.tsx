'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { Mail, Phone, MessageCircle, MapPin, Clock, ChevronDown } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
   useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 3000)
  }

  const faqItems = [
    {
      question: "What is the minimum order quantity for eggs?",
      answer: "The minimum order quantity is 1000 eggs. This ensures we can provide bulk pricing and efficient logistics for your business."
    },

    {
      question: "What is the lead time for orders?",
      answer: "Our standard lead time is 20-25 days from the date of order confirmation and payment. We work to deliver as quickly as possible while maintaining quality standards."
    },

    {
      question: "What payment options do you accept?",
      answer: "We accept three payment types: Advance Payment (100% upfront), Part Advance (50% advance, 50% on delivery), and Letter of Credit (LC) for corporate accounts."
    },

    {
      question: "Are the eggs fresh and certified?",
      answer: "Yes! All our eggs are farm-fresh, collected daily from certified farms, and undergo strict quality control checks. We maintain temperature-controlled storage and packaging."
    },

    {
      question: "Do you offer export services to countries outside India?",
      answer: "Yes, we export to 20+ countries worldwide. We handle all documentation, customs, and logistics. Contact us for specific country availability."
    },

    {
      question: "Can I get a price quote?",
      answer: "Please contact us via WhatsApp, email, or phone with your requirements, and we'll provide a detailed quotation within 24 hours."
    },

    {
      question: "What is your return or damage policy?",
      answer: "We ensure eggs are packed securely to prevent breakage. In case of damage during transit, please report within 48 hours with photos, and we'll arrange replacement shipment."
    },

    {
      question: "Do you have minimum order frequency requirements?",
      answer: "No minimum frequency required. You can order as per your business needs - whether it's one-time or regular bulk orders."
    }
  ]

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header isScrolled={false} />
      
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
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6">Get in Touch</h1>
          <p className="text-xl text-black/80 max-w-2xl mx-auto">
            Have questions about our premium eggs? We're here to help and would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Contact Information</h2>
              
              <div className="space-y-8">
                {/* Email */}
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-2">Email</h3>
                    <a href="mailto:luraimportexportcompany@gmail.com" className="text-foreground/70 hover:text-secondary transition-colors break-all">
                      luraimportexportcompany@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-2">Phone</h3>
                    <a href="tel:+919952891947" className="text-foreground/70 hover:text-secondary transition-colors">
                      +91 9952891947
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-2">WhatsApp Business</h3>
                    <a href="https://wa.me/8870594749" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-secondary transition-colors">
                      +91 8870594749
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-2">Address</h3>
                    <p className="text-foreground/70">
                      11 Main Road North<br />
                      Salaiputhur, Kalakad<br />
                      627107
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-2">Business Hours</h3>
                    <p className="text-foreground/70">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-primary mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                    placeholder="Tell us your message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-semibold hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {submitted ? 'Message Sent Successfully!' : 'Send Message'}
                </button>
              </form>

              {submitted && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">Thank you! We'll get back to you soon.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">
              Frequently Asked Questions
            </h2>
            <p className="text-foreground/70 text-lg">
              Find answers to common questions about our products and services
            </p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow duration-300"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary/5 transition-colors duration-200"
                >
                  <h3 className="font-semibold text-primary text-left">{item.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-secondary flex-shrink-0 transition-transform duration-300 ${
                      expandedFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 py-4 border-t border-border bg-background/50">
                    <p className="text-foreground/70 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Prefer Quick Communication?</h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto text-lg">
            Connect with us directly on WhatsApp for instant responses to your inquiries
          </p>
          <a
            href="https://wa.me/8870594749"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Open WhatsApp Chat
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
